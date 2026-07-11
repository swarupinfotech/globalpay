import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyRazorpayPayment } from '@/lib/payments';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headers = Object.fromEntries(request.headers.entries());
    const parsedBody = JSON.parse(body);

    // Log webhook
    await prisma.webhookLog.create({
      data: {
        source: 'razorpay',
        event: headers['x-razorpay-event'] || 'unknown',
        payload: body,
        headers: JSON.stringify(headers),
      },
    });

    switch (parsedBody.event) {
      case 'payment.captured': {
        const payment = parsedBody.payload.payment.entity;
        const verified = await verifyRazorpayPayment(
          payment.order_id,
          payment.id,
          headers['x-razorpay-signature'] || ''
        );

        if (verified) {
          await prisma.webhookLog.updateMany({
            where: { source: 'razorpay' },
            data: { processed: true },
          });
        }
        break;
      }

      case 'payment.failed': {
        const failedPayment = parsedBody.payload.payment.entity;
        await prisma.payment.updateMany({
          where: { gatewayPaymentId: failedPayment.id },
          data: { status: 'FAILED' },
        });

        await prisma.transaction.updateMany({
          where: { gatewayTxnId: failedPayment.id },
          data: { status: 'FAILED' },
        });
        break;
      }

      default:
        console.log(`Unhandled event: ${parsedBody.event}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
