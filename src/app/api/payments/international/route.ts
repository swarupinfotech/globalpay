import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { createInternationalPayment } from '@/lib/payments';
import prisma from '@/lib/prisma';
import { z } from 'zod';

const internationalSchema = z.object({
  amount: z.number().positive().max(1000000),
  currency: z.string().min(3).max(3),
  method: z.enum(['paypal', 'card', 'apple_pay', 'google_pay']),
  customerName: z.string().min(1).max(100),
  customerEmail: z.string().email(),
  customerPhone: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validated = internationalSchema.parse(body);

    const { transaction, payment, referenceId } = await createInternationalPayment(
      user.id,
      {
        amount: validated.amount,
        currency: validated.currency,
        method: validated.method,
        customerName: validated.customerName,
        customerEmail: validated.customerEmail,
        customerPhone: validated.customerPhone,
      }
    );

    let checkoutUrl = '';

    if (validated.method === 'paypal') {
      checkoutUrl = `https://www.sandbox.paypal.com/checkoutnow?token=${referenceId}`;
    } else if (validated.method === 'card') {
      checkoutUrl = `/checkout?session=${referenceId}`;
    }

    await prisma.auditLog.create({
      data: {
        userId: user.id,
        action: 'CREATE_PAYMENT',
        resource: 'Transaction',
        resourceId: transaction.id,
        details: JSON.stringify({
          referenceId,
          amount: validated.amount,
          currency: validated.currency,
          method: validated.method,
        }),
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
        method: validated.method,
        checkoutUrl,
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
    console.error('International payment error:', error);
    return NextResponse.json(
      { error: 'Failed to create payment' },
      { status: 500 }
    );
  }
}
