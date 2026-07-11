'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  History, Search, Filter, Download, Eye, ChevronLeft, ChevronRight,
  ArrowUpDown, Calendar, IndianRupee, Globe as GlobeIcon
} from 'lucide-react';

const mockTransactions = [
  { id: 'TXN-3KX9F2', amount: 2499, currency: 'INR', status: 'SUCCESS', method: 'UPI', customer: 'Rahul Sharma', type: 'INDIAN', date: '2025-01-15 14:30', description: 'Product Purchase' },
  { id: 'TXN-4LM8P1', amount: 149.99, currency: 'USD', status: 'SUCCESS', method: 'Visa', customer: 'John Smith', type: 'INTERNATIONAL', date: '2025-01-15 14:25', description: 'Subscription' },
  { id: 'TXN-5NP7Q3', amount: 899, currency: 'INR', status: 'PENDING', method: 'GPay', customer: 'Priya Patel', type: 'INDIAN', date: '2025-01-15 14:20', description: 'Service Fee' },
  { id: 'TXN-6RS2T4', amount: 299.99, currency: 'EUR', status: 'FAILED', method: 'PayPal', customer: 'Marie Dubois', type: 'INTERNATIONAL', date: '2025-01-15 14:15', description: 'Consultation' },
  { id: 'TXN-7UV5W6', amount: 5499, currency: 'INR', status: 'SUCCESS', method: 'Paytm', customer: 'Amit Kumar', type: 'INDIAN', date: '2025-01-15 14:10', description: 'Product Purchase' },
  { id: 'TXN-8XY3Z8', amount: 199.99, currency: 'GBP', status: 'SUCCESS', method: 'Mastercard', customer: 'James Wilson', type: 'INTERNATIONAL', date: '2025-01-15 14:05', description: 'Digital Goods' },
  { id: 'TXN-9AB1C3', amount: 1299, currency: 'INR', status: 'REFUNDED', method: 'UPI', customer: 'Sneha Gupta', type: 'INDIAN', date: '2025-01-15 13:55', description: 'Refund' },
  { id: 'TXN-0DE4F5', amount: 89.99, currency: 'USD', status: 'SUCCESS', method: 'Apple Pay', customer: 'Sarah Connor', type: 'INTERNATIONAL', date: '2025-01-15 13:50', description: 'Subscription' },
];

export default function HistoryPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const filtered = mockTransactions.filter((txn) => {
    if (search && !txn.id.includes(search) && !txn.customer.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter !== 'all' && txn.status !== statusFilter) return false;
    if (typeFilter !== 'all' && txn.type !== typeFilter) return false;
    return true;
  });

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      SUCCESS: 'bg-emerald-50 text-emerald-700',
      PENDING: 'bg-amber-50 text-amber-700',
      FAILED: 'bg-red-50 text-red-700',
      REFUNDED: 'bg-purple-50 text-purple-700',
    };
    return colors[status] || 'bg-gray-50 text-gray-700';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-800">Transaction History</h1>
          <p className="text-gray-500 text-sm">View and manage all your transactions.</p>
        </div>
        <button className="btn-secondary text-sm !py-2">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ID or customer..."
              className="input-field !pl-9 !py-2.5 text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="input-field !w-auto !py-2.5 text-sm"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="SUCCESS">Success</option>
            <option value="PENDING">Pending</option>
            <option value="FAILED">Failed</option>
            <option value="REFUNDED">Refunded</option>
          </select>
          <select
            className="input-field !w-auto !py-2.5 text-sm"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="INDIAN">Indian</option>
            <option value="INTERNATIONAL">International</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/80">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                  <span className="flex items-center gap-1">ID <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Customer</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Amount</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Type</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Method</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Date</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((txn, i) => (
                <motion.tr
                  key={txn.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-mono text-navy-800">{txn.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{txn.customer}</td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-navy-800">
                      {txn.currency === 'INR' ? '₹' : txn.currency === 'USD' ? '$' : txn.currency === 'EUR' ? '€' : '£'}
                      {txn.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium ${txn.type === 'INDIAN' ? 'text-emerald-600' : 'text-blue-600'}`}>
                      {txn.type === 'INDIAN' ? <IndianRupee className="w-3 h-3" /> : <GlobeIcon className="w-3 h-3" />}
                      {txn.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{txn.method}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(txn.status)}`}>
                      {txn.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{txn.date}</td>
                  <td className="px-6 py-4">
                    <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                      <Eye className="w-4 h-4 text-gray-500" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <div className="text-sm text-gray-500">
            Showing {filtered.length} of {mockTransactions.length} transactions
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors" disabled>
              <ChevronLeft className="w-4 h-4 text-gray-400" />
            </button>
            <button className="w-8 h-8 rounded-lg bg-brand-500 text-white text-sm font-medium">1</button>
            <button className="w-8 h-8 rounded-lg hover:bg-gray-100 text-sm font-medium text-gray-600">2</button>
            <button className="w-8 h-8 rounded-lg hover:bg-gray-100 text-sm font-medium text-gray-600">3</button>
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
