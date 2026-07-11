'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, IndianRupee,
  DollarSign, Clock, CheckCircle2, XCircle, Activity, Users, Wallet,
  ArrowRight, Globe, Smartphone, CreditCard, RefreshCw
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const stats = [
  { label: 'Total Revenue', value: '₹12,45,678', change: '+12.5%', trend: 'up', icon: IndianRupee, color: 'bg-emerald-50 text-emerald-600' },
  { label: "Today's Payments", value: '₹45,890', change: '+8.2%', trend: 'up', icon: Wallet, color: 'bg-blue-50 text-blue-600' },
  { label: 'Pending', value: '23', change: '-2.1%', trend: 'down', icon: Clock, color: 'bg-amber-50 text-amber-600' },
  { label: 'Success Rate', value: '98.5%', change: '+0.3%', trend: 'up', icon: CheckCircle2, color: 'bg-purple-50 text-purple-600' },
];

const recentTransactions = [
  { id: 'TXN-3KX9F2', amount: 2499, currency: 'INR', status: 'SUCCESS', method: 'UPI', customer: 'Rahul Sharma', time: '2 min ago' },
  { id: 'TXN-4LM8P1', amount: 149.99, currency: 'USD', status: 'SUCCESS', method: 'Visa', customer: 'John Smith', time: '5 min ago' },
  { id: 'TXN-5NP7Q3', amount: 899, currency: 'INR', status: 'PENDING', method: 'GPay', customer: 'Priya Patel', time: '8 min ago' },
  { id: 'TXN-6RS2T4', amount: 299.99, currency: 'EUR', status: 'FAILED', method: 'PayPal', customer: 'Marie Dubois', time: '12 min ago' },
  { id: 'TXN-7UV5W6', amount: 5499, currency: 'INR', status: 'SUCCESS', method: 'Paytm', customer: 'Amit Kumar', time: '15 min ago' },
  { id: 'TXN-8XY3Z8', amount: 199.99, currency: 'GBP', status: 'SUCCESS', method: 'Mastercard', customer: 'James Wilson', time: '18 min ago' },
];

const paymentMethods = [
  { name: 'UPI', count: 1234, percentage: 45, color: 'bg-emerald-500' },
  { name: 'Cards', count: 856, percentage: 31, color: 'bg-blue-500' },
  { name: 'PayPal', count: 432, percentage: 16, color: 'bg-amber-500' },
  { name: 'Wallets', count: 234, percentage: 8, color: 'bg-purple-500' },
];

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState('7d');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-800">Dashboard</h1>
          <p className="text-gray-500 text-sm">Welcome back! Here&apos;s your payment overview.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-gray-100 rounded-xl p-1">
            {['24h', '7d', '30d', '90d'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  timeRange === range
                    ? 'bg-white text-navy-800 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <button className="btn-secondary !py-2 !px-4 text-sm">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial="hidden"
            animate="visible"
            variants={{ ...fadeInUp, visible: { ...fadeInUp.visible, transition: { delay: i * 0.1 } } }}
            className="card p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-medium flex items-center gap-1 ${stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
                {stat.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-navy-800">{stat.value}</div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-navy-800">Revenue Overview</h3>
            <Link href="/dashboard/analytics" className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1">
              View Details <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="h-64 flex items-end gap-2">
            {[40, 65, 45, 80, 60, 90, 75, 85, 55, 95, 70, 88].map((height, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="flex-1 bg-gradient-to-t from-brand-500 to-brand-300 rounded-t-lg relative group cursor-pointer"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-navy-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  ₹{(height * 150).toLocaleString('en-IN')}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-400">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
            <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="card p-6">
          <h3 className="font-semibold text-navy-800 mb-6">Payment Methods</h3>
          <div className="space-y-4">
            {paymentMethods.map((method, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">{method.name}</span>
                  <span className="text-sm font-medium text-navy-800">{method.count}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${method.percentage}%` }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className={`h-full ${method.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Actions</h4>
            <div className="grid grid-cols-2 gap-2">
              <Link href="/dashboard/payments/indian" className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-700 text-sm font-medium hover:bg-emerald-100 transition-colors">
                <Smartphone className="w-4 h-4" /> UPI Payment
              </Link>
              <Link href="/dashboard/payments/international" className="flex items-center gap-2 p-3 rounded-xl bg-blue-50 text-blue-700 text-sm font-medium hover:bg-blue-100 transition-colors">
                <CreditCard className="w-4 h-4" /> Card Payment
              </Link>
              <Link href="/dashboard/history" className="flex items-center gap-2 p-3 rounded-xl bg-purple-50 text-purple-700 text-sm font-medium hover:bg-purple-100 transition-colors">
                <Globe className="w-4 h-4" /> View History
              </Link>
              <Link href="/dashboard/analytics" className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 text-amber-700 text-sm font-medium hover:bg-amber-100 transition-colors">
                <Activity className="w-4 h-4" /> Analytics
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="font-semibold text-navy-800">Recent Transactions</h3>
          <Link href="/dashboard/history" className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Transaction</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Customer</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Amount</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Method</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((txn, i) => (
                <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono text-navy-800">{txn.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-700">{txn.customer}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-navy-800">
                      {txn.currency === 'INR' ? '₹' : txn.currency === 'USD' ? '$' : txn.currency === 'EUR' ? '€' : '£'}
                      {txn.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{txn.method}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      txn.status === 'SUCCESS' ? 'bg-emerald-50 text-emerald-700' :
                      txn.status === 'PENDING' ? 'bg-amber-50 text-amber-700' :
                      'bg-red-50 text-red-700'
                    }`}>
                      {txn.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-500">{txn.time}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
