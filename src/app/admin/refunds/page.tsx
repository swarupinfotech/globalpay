'use client';

import { RefreshCw, Eye, CheckCircle2, XCircle, Clock } from 'lucide-react';

const refunds = [
  { id: 'REF-001', transactionId: 'TXN-A1B2C3', user: 'Rahul Sharma', amount: 499, currency: 'INR', status: 'COMPLETED', reason: 'Product not delivered', date: '2025-01-15' },
  { id: 'REF-002', transactionId: 'TXN-D4E5F6', user: 'John Smith', amount: 49.99, currency: 'USD', status: 'PENDING', reason: 'Duplicate charge', date: '2025-01-14' },
  { id: 'REF-003', transactionId: 'TXN-G7H8I9', user: 'Priya Patel', amount: 200, currency: 'INR', status: 'PROCESSING', reason: 'Wrong amount', date: '2025-01-13' },
];

export default function AdminRefundsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800">Refund Management</h1>
        <p className="text-gray-500 text-sm">Process and track refund requests.</p>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/80">
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">ID</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">User</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Amount</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Reason</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Status</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {refunds.map((refund) => (
              <tr key={refund.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                <td className="px-6 py-4 text-sm font-mono text-navy-800">{refund.id}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{refund.user}</td>
                <td className="px-6 py-4 text-sm font-semibold text-navy-800">
                  {refund.currency === 'INR' ? '₹' : '$'}{refund.amount.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{refund.reason}</td>
                <td className="px-6 py-4">
                  <span className={`badge ${
                    refund.status === 'COMPLETED' ? 'badge-success' :
                    refund.status === 'PENDING' ? 'badge-warning' : 'badge-info'
                  }`}>
                    {refund.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-1">
                    {refund.status === 'PENDING' && (
                      <>
                        <button className="p-1.5 rounded-lg hover:bg-emerald-50"><CheckCircle2 className="w-4 h-4 text-emerald-500" /></button>
                        <button className="p-1.5 rounded-lg hover:bg-red-50"><XCircle className="w-4 h-4 text-red-500" /></button>
                      </>
                    )}
                    <button className="p-1.5 rounded-lg hover:bg-gray-100"><Eye className="w-4 h-4 text-gray-500" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
