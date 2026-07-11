import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const referenceId = searchParams.get('referenceId');

    if (!referenceId) {
      return NextResponse.json({ error: 'Reference ID required' }, { status: 400 });
    }

    const transaction = await prisma.transaction.findUnique({
      where: { referenceId },
      include: { payment: true, refund: true },
    });

    if (!transaction) {
      return NextResponse.json({ error: 'Transaction not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: {
        referenceId: transaction.referenceId,
        amount: transaction.amount,
        currency: transaction.currency,
        status: transaction.status,
        paymentType: transaction.paymentType,
        gateway: transaction.gateway,
        customerName: transaction.customerName,
        description: transaction.description,
        paidAt: transaction.payment?.paidAt,
        createdAt: transaction.createdAt,
        method: transaction.payment?.method,
        receiptUrl: transaction.payment?.receiptUrl,
      },
    });
  } catch (error) {
    console.error('Verify payment error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
