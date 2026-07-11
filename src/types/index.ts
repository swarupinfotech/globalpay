export interface User {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  phone: string | null;
  role: 'USER' | 'ADMIN';
  isVerified: boolean;
  provider: string;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  referenceId: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'INITIATED' | 'PROCESSING' | 'SUCCESS' | 'FAILED' | 'REFUNDED' | 'DISPUTED';
  paymentType: 'INDIAN' | 'INTERNATIONAL';
  gateway: string;
  gatewayTxnId: string | null;
  description: string | null;
  customerName: string | null;
  customerEmail: string | null;
  customerPhone: string | null;
  metadata: Record<string, unknown> | null;
  webhookVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  transactionId: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED' | 'CANCELLED';
  paymentType: 'INDIAN' | 'INTERNATIONAL';
  gateway: string;
  gatewayPaymentId: string | null;
  method: string | null;
  upiId: string | null;
  upiQrCode: string | null;
  upiLink: string | null;
  cardLast4: string | null;
  cardBrand: string | null;
  receiptUrl: string | null;
  metadata: Record<string, unknown> | null;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Refund {
  id: string;
  transactionId: string;
  paymentId: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  reason: string | null;
  gatewayRefundId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

export interface DashboardStats {
  totalRevenue: number;
  todayPayments: number;
  pendingTransactions: number;
  successfulTransactions: number;
  failedTransactions: number;
  totalUsers: number;
  revenueChart: { date: string; amount: number }[];
  transactionChart: { date: string; count: number }[];
  recentTransactions: Transaction[];
  topPaymentMethods: { method: string; count: number; percentage: number }[];
}

export interface IndianPaymentRequest {
  amount: number;
  currency: 'INR';
  purpose: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
}

export interface InternationalPaymentRequest {
  amount: number;
  currency: string;
  method: 'paypal' | 'card' | 'apple_pay' | 'google_pay';
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  cardDetails?: {
    number: string;
    expMonth: number;
    expYear: number;
    cvc: string;
  };
  billingAddress?: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string | null;
  price: number;
  currency: string;
  interval: string;
  features: string[];
  isActive: boolean;
}
