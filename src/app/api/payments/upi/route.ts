import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { createIndianPayment } from '@/lib/payments';
import prisma from '@/lib/prisma';
import { z } from 'zod';
import QRCode from 'qrcode';

const upiSchema = z.object({
  amount: z.number().positive().max(1000000),
  currency: z.literal('INR'),
  purpose: z.string().min(1).max(200),
  customerName: z.string().min(1).max(100),
  customerEmail: z.string().email().optional(),
  customerPhone: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validated = upiSchema.parse(body);

    const { transaction, payment, referenceId } = await createIndianPayment(
      user.id,
      {
        amount: validated.amount,
        currency: validated.currency,
        purpose: validated.purpose,
        customerName: validated.customerName,
        customerEmail: validated.customerEmail,
        customerPhone: validated.customerPhone,
      }
    );

    // Generate UPI QR Code data
    const upiId = process.env.MERCHANT_UPI_ID || 'merchant@upi';
    const upiString = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(validated.customerName)}&am=${validated.amount}&cu=${validated.currency}&tn=${encodeURIComponent(validated.purpose)}&tr=${referenceId}`;

    const qrCodeDataUrl = await QRCode.toDataURL(upiString, {
      width: 300,
      margin: 2,
      color: { dark: '#064e3b', light: '#ffffff' },
    });

    // Update payment with QR code and UPI link
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        upiQrCode: qrCodeDataUrl,
        upiLink: upiString,
      },
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: user.id,
        action: 'CREATE_PAYMENT',
        resource: 'Transaction',
        resourceId: transaction.id,
        details: JSON.stringify({ referenceId, amount: validated.amount, currency: validated.currency }),
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        referenceId,
        transactionId: transaction.id,
        paymentId: payment.id,
        amount: validated.amount,
        currency: validated.currency,
        qrCode: qrCodeDataUrl,
        upiLink: upiString,
        upiId,
        status: 'PENDING',
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }
    console.error('UPI payment error:', error);
    return NextResponse.json(
      { error: 'Failed to create payment' },
      { status: 500 }
    );
  }
}
