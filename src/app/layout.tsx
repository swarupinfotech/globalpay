import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'GlobalPay Hub - Enterprise Payment Platform',
  description: 'A modern, secure payment integration platform for Indian and International payments.',
  keywords: ['payments', 'UPI', 'Razorpay', 'Stripe', 'PayPal', 'fintech', 'enterprise'],
  authors: [{ name: 'GlobalPay Hub' }],
  openGraph: {
    title: 'GlobalPay Hub',
    description: 'Enterprise Payment Platform',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
