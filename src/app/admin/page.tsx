'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Users, IndianRupee, TrendingUp, Clock, CheckCircle2, XCircle,
  ArrowUpRight, ArrowDownRight, RefreshCw, Eye, Shield, BarChart3,
  Activity, Globe, AlertTriangle, DollarSign, Wallet, CreditCard,
  ArrowRight, Layers
} from 'lucide-react';

const stats = [
  { label: 'Total Revenue', value: '₹45,67,890', change: '+24.5%', up: true, icon: IndianRupee, color: 'bg-emerald-50 text-emerald-600' },
  { label: "Today's Payments", value: '₹1,23,456', change: '+12.3%', up: true, icon: Wallet, color: 'bg-blue-50 text-blue-600' },
  { label: 'Pending', value: '47', change: '-8.2%', up: false, icon: Clock, color: 'bg-amber-50 text-amber-600' },
  { label: 'Failed', value: '12', change: '-15.6%', up: false, icon: XCircle, color: 'bg-red-50 text-red-600' },
  { label: 'Total Users', value: '2,845', change: '+18.7%', up: true, icon: Users, color: 'bg-purple-50 text-purple-600' },
  { label: 'Success Rate', value: '98.9%', change: '+0.4%', up: true, icon: CheckCircle2, color: 'bg-sky-50 text-sky-600' },
];

const recentTransactions = [
  { id: 'TXN-A1B2C3', user: 'Rahul Sharma', amount: 2499, currency: 'INR', status: 'SUCCESS', method: 'UPI', time: '2 min ago' },
  { id: 'TXN-D4E5F6', user: 'John Smith', amount: 149.99, currency: 'USD', status: 'SUCCESS', method: 'Visa', time: '5 min ago' },
  { id: 'TXN-G7H8I9', user: 'Priya Patel', amount: 899, currency: 'INR', status: 'PENDING', method: 'GPay', time: '8 min ago' },
  { id: 'TXN-J1K2L3', user: 'Marie Dubois', amount: 299.99, currency: 'EUR', status: 'FAILED', method: 'PayPal', time: '12 min ago' },
  { id: 'TXN-M4N5O6', user: 'Amit Kumar', amount: 5499, currency: 'INR', status: 'SUCCESS', method: 'Paytm', time: '15 min ago' },
];

const recentUsers = [
  { name: 'Rajesh Verma', email: 'rajesh@example.com', plan: 'Growth', joined: '2 hours ago' },
  { name: 'Sarah Connor', email: 'sarah@example.com', plan: 'Starter', joined: '5 hours ago' },
  { name: 'Priya Sharma', email: 'priya@example.com', plan: 'Enterprise', joined: '1 day ago' },
  { name: 'James Wilson', email: 'james@example.com', plan: 'Growth', joined: '2 days ago' },
];

const webhookLogs = [
  { source: 'Razorpay', event: 'payment.captured', status: 'success', time: '1 min ago' },
  { source: 'Stripe', event: 'payment_intent.succeeded', status: 'success', time: '3 min ago' },
  { source: 'PayPal', event: 'PAYMENT.CAPTURED', status: 'success', time: '5 min ago' },
  { source: 'Razorpay', event: 'payment.failed', status: 'error', time: '8 min ago' },
];

export default function AdminPage() {
  const [period, setPeriod] = useState('7d');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-800 flex items-center gap-2">
            <Shield className="w-6 h-6 text-purple-600" />
            Admin Dashboard
          </h1>
          <p className="text-gray-500 text-sm">Overview of your platform performance.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-gray-100 rounded-xl p-1">
            {['24h', '7d', '30d', '90d'].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  period === p ? 'bg-white text-navy-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <button className="btn-secondary !py-2 !px-4 text-sm">
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-4 h-4" />
              </div>
              <span className={`text-[10px] font-medium flex items-center gap-0.5 ${stat.up ? 'text-emerald-600' : 'text-red-600'}`}>
                {stat.up ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                {stat.change}
              </span>
            </div>
            <div className="text-lg font-bold text-navy-800">{stat.value}</div>
            <div className="text-[11px] text-gray-500">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Admin Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'User Management', href: '/admin/users', icon: Users, color: 'bg-blue-50 text-blue-600 border-blue-100' },
          { label: 'Transactions', href: '/admin/transactions', icon: IndianRupee, color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
          { label: 'Refunds', href: '/admin/refunds', icon: RefreshCw, color: 'bg-amber-50 text-amber-600 border-amber-100' },
          { label: 'Payment Logs', href: '/admin/logs', icon: Activity, color: 'bg-purple-50 text-purple-600 border-purple-100' },
        ].map((action, i) => (
          <Link key={i} href={action.href} className={`card p-4 flex items-center gap-3 hover:shadow-md transition-all border ${action.color}`}>
            <action.icon className="w-5 h-5" />
            <span className="font-medium text-sm">{action.label}</span>
            <ArrowRight className="w-4 h-4 ml-auto" />
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 card p-6">
          <h3 className="font-semibold text-navy-800 mb-6">Revenue Overview</h3>
          <div className="h-48 flex items-end gap-2">
            {[35, 55, 40, 70, 50, 85, 65, 80, 45, 90, 60, 75].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="flex-1 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-lg"
              />
            ))}
          </div>
        </div>

        {/* Webhook Logs */}
        <div className="card p-6">
          <h3 className="font-semibold text-navy-800 mb-4">Recent Webhooks</h3>
          <div className="space-y-3">
            {webhookLogs.map((log, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-navy-800">{log.source}</span>
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                    log.status === 'success' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {log.status}
                  </span>
                </div>
                <div className="text-xs text-gray-500 font-mono">{log.event}</div>
                <div className="text-[10px] text-gray-400 mt-1">{log.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="card">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h3 className="font-semibold text-navy-800">Recent Transactions</h3>
            <Link href="/admin/transactions" className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentTransactions.map((txn, i) => (
              <div key={i} className="px-6 py-3 flex items-center justify-between hover:bg-gray-50/50">
                <div>
                  <div className="text-sm font-medium text-navy-800">{txn.user}</div>
                  <div className="text-xs text-gray-500 font-mono">{txn.id}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-navy-800">
                    {txn.currency === 'INR' ? '₹' : '$'}{txn.amount.toLocaleString()}
                  </div>
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                    txn.status === 'SUCCESS' ? 'bg-emerald-100 text-emerald-700' :
                    txn.status === 'PENDING' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {txn.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Users */}
        <div className="card">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h3 className="font-semibold text-navy-800">New Users</h3>
            <Link href="/admin/users" className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentUsers.map((user, i) => (
              <div key={i} className="px-6 py-3 flex items-center justify-between hover:bg-gray-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
                    <span className="text-xs font-semibold text-brand-700">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-navy-800">{user.name}</div>
                    <div className="text-xs text-gray-500">{user.email}</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-gray-100 text-gray-700">
                    {user.plan}
                  </span>
                  <div className="text-[10px] text-gray-400 mt-1">{user.joined}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
