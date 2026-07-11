'use client';

import { useState } from 'react';
import { Search, Eye, Download, ArrowUpDown } from 'lucide-react';

const transactions = [
  { id: 'TXN-A1B2C3', user: 'Rahul Sharma', amount: 2499, currency: 'INR', status: 'SUCCESS', method: 'UPI', type: 'INDIAN', date: '2025-01-15 14:30' },
  { id: 'TXN-D4E5F6', user: 'John Smith', amount: 149.99, currency: 'USD', status: 'SUCCESS', method: 'Visa', type: 'INTERNATIONAL', date: '2025-01-15 14:25' },
  { id: 'TXN-G7H8I9', user: 'Priya Patel', amount: 899, currency: 'INR', status: 'PENDING', method: 'GPay', type: 'INDIAN', date: '2025-01-15 14:20' },
  { id: 'TXN-J1K2L3', user: 'Marie Dubois', amount: 299.99, currency: 'EUR', status: 'FAILED', method: 'PayPal', type: 'INTERNATIONAL', date: '2025-01-15 14:15' },
  { id: 'TXN-M4N5O6', user: 'Amit Kumar', amount: 5499, currency: 'INR', status: 'SUCCESS', method: 'Paytm', type: 'INDIAN', date: '2025-01-15 14:10' },
];

export default function AdminTransactionsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = transactions.filter(t => {
    if (search && !t.id.includes(search) && !t.user.includes(search)) return false;
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800">All Transactions</h1>
        <p className="text-gray-500 text-sm">View and manage all platform transactions.</p>
      </div>

      <div className="card p-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search..." className="input-field !pl-9 !py-2.5 text-sm" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="input-field !w-auto !py-2.5 text-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="SUCCESS">Success</option>
            <option value="PENDING">Pending</option>
            <option value="FAILED">Failed</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/80">
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">ID</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">User</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Amount</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Type</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Method</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Status</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Date</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((txn) => (
              <tr key={txn.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                <td className="px-6 py-4 text-sm font-mono text-navy-800">{txn.id}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{txn.user}</td>
                <td className="px-6 py-4 text-sm font-semibold text-navy-800">
                  {txn.currency === 'INR' ? '₹' : txn.currency === 'USD' ? '$' : '€'}{txn.amount.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{txn.type}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{txn.method}</td>
                <td className="px-6 py-4">
                  <span className={`badge ${txn.status === 'SUCCESS' ? 'badge-success' : txn.status === 'PENDING' ? 'badge-warning' : 'badge-error'}`}>
                    {txn.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{txn.date}</td>
                <td className="px-6 py-4">
                  <button className="p-1.5 rounded-lg hover:bg-gray-100"><Eye className="w-4 h-4 text-gray-500" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
