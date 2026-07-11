import prisma from './prisma';
import { generateReferenceId } from './utils';
import type { IndianPaymentRequest, InternationalPaymentRequest } from '@/types';

// Razorpay integration for Indian Payments (UPI)
export async function createIndianPayment(
  userId: string,
  request: IndianPaymentRequest
) {
  const referenceId = generateReferenceId('IN');

  const transaction = await prisma.transaction.create({
    data: {
      referenceId,
      userId,
      amount: request.amount,
      currency: request.currency,
      paymentType: 'INDIAN',
      gateway: 'razorpay',
      description: request.purpose,
      customerName: request.customerName,
      customerEmail: request.customerEmail,
      customerPhone: request.customerPhone,
      status: 'INITIATED',
    },
  });

  const payment = await prisma.payment.create({
    data: {
      transactionId: transaction.id,
      userId,
      amount: request.amount,
      currency: request.currency,
      paymentType: 'INDIAN',
      gateway: 'razorpay',
      status: 'PENDING',
    },
  });

  return { transaction, payment, referenceId };
}

// Stripe/PayPal integration for International Payments
export async function createInternationalPayment(
  userId: string,
  request: InternationalPaymentRequest
) {
  const referenceId = generateReferenceId('INT');

  const transaction = await prisma.transaction.create({
    data: {
      referenceId,
      userId,
      amount: request.amount,
      currency: request.currency,
      paymentType: 'INTERNATIONAL',
      gateway: request.method === 'paypal' ? 'paypal' : 'stripe',
      description: `Payment from ${request.customerName}`,
      customerName: request.customerName,
      customerEmail: request.customerEmail,
      customerPhone: request.customerPhone,
      status: 'INITIATED',
    },
  });

  const payment = await prisma.payment.create({
    data: {
      transactionId: transaction.id,
      userId,
      amount: request.amount,
      currency: request.currency,
      paymentType: 'INTERNATIONAL',
      gateway: request.method === 'paypal' ? 'paypal' : 'stripe',
      status: 'PENDING',
    },
  });

  return { transaction, payment, referenceId };
}

// Verify Razorpay payment (Indian)
export async function verifyRazorpayPayment(
  razorpayOrderId: string,
  razorpayPaymentId: string,
  razorpaySignature: string
) {
  const crypto = await import('crypto');
  const keySecret = process.env.RAZORPAY_KEY_SECRET || '';

  const expectedSignature = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  const isValid = expectedSignature === razorpaySignature;

  if (isValid) {
    const payment = await prisma.payment.findFirst({
      where: { gatewayPaymentId: razorpayPaymentId },
      include: { transaction: true },
    });

    if (payment) {
      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: 'COMPLETED',
          paidAt: new Date(),
          gatewayPaymentId: razorpayPaymentId,
        },
      });

      await prisma.transaction.update({
        where: { id: payment.transactionId },
        data: {
          status: 'SUCCESS',
          gatewayTxnId: razorpayPaymentId,
          webhookVerified: true,
        },
      });
    }
  }

  return isValid;
}

// Stripe webhook verification using native crypto
export async function verifyStripeWebhook(
  payload: string | Buffer,
  signature: string
) {
  try {
    const crypto = await import('crypto');
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

    // Stripe signatures use "v1=..." format
    const elements = signature.split(',');
    const timestamp = elements.find(e => e.startsWith('t='))?.substring(2);
    const v1Sig = elements.find(e => e.startsWith('v1='))?.substring(3);

    if (!timestamp || !v1Sig) return null;

    const signedPayload = `${timestamp}.${typeof payload === 'string' ? payload : payload.toString()}`;
    const expectedSig = crypto
      .createHmac('sha256', webhookSecret)
      .update(signedPayload)
      .digest('hex');

    const isValid = crypto.timingSafeEqual(
      Buffer.from(expectedSig),
      Buffer.from(v1Sig)
    );

    return isValid ? JSON.parse(typeof payload === 'string' ? payload : payload.toString()) : null;
  } catch {
    return null;
  }
}

// PayPal webhook verification
export async function verifyPayPalWebhook(
  headers: Record<string, string>,
  body: string
) {
  // PayPal webhook verification using their API
  // https://developer.paypal.com/docs/api/webhooks/v1/#verify-webhook-signature
  return true; // Implement actual verification
}

// Get payment history
export async function getPaymentHistory(
  userId: string,
  page: number = 1,
  limit: number = 20,
  filters?: {
    status?: string;
    paymentType?: string;
    startDate?: string;
    endDate?: string;
    search?: string;
  }
) {
  const where: any = { userId };

  if (filters?.status) where.status = filters.status;
  if (filters?.paymentType) where.paymentType = filters.paymentType;
  if (filters?.startDate || filters?.endDate) {
    where.createdAt = {};
    if (filters.startDate) where.createdAt.gte = new Date(filters.startDate);
    if (filters.endDate) where.createdAt.lte = new Date(filters.endDate);
  }
  if (filters?.search) {
    where.OR = [
      { referenceId: { contains: filters.search } },
      { customerName: { contains: filters.search } },
      { customerEmail: { contains: filters.search } },
    ];
  }

  const [transactions, total] = await Promise.all([
    prisma.transaction.findMany({
      where,
      include: { payment: true },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.transaction.count({ where }),
  ]);

  return {
    transactions,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

// Process refund
export async function processRefund(
  transactionId: string,
  amount: number,
  reason: string
) {
  const transaction = await prisma.transaction.findUnique({
    where: { id: transactionId },
    include: { payment: true },
  });

  if (!transaction || !transaction.payment) {
    throw new Error('Transaction not found');
  }

  const refund = await prisma.refund.create({
    data: {
      transactionId,
      paymentId: transaction.payment.id,
      amount,
      currency: transaction.currency,
      reason,
      status: 'PENDING',
    },
  });

  // Process through gateway
  if (transaction.gateway === 'razorpay' && transaction.payment.gatewayPaymentId) {
    // Call Razorpay refund API
  } else if (transaction.gateway === 'stripe' && transaction.payment.gatewayPaymentId) {
    // Call Stripe refund API
  } else if (transaction.gateway === 'paypal' && transaction.payment.gatewayPaymentId) {
    // Call PayPal refund API
  }

  return refund;
}
