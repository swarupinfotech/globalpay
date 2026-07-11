'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3, TrendingUp, ArrowUpRight, ArrowDownRight, IndianRupee,
  Globe, Calendar, Download, RefreshCw
} from 'lucide-react';

const stats = [
  { label: 'Total Revenue', value: '₹24,56,789', change: '+18.2%', up: true },
  { label: 'Total Transactions', value: '3,456', change: '+12.5%', up: true },
  { label: 'Average Transaction', value: '₹711', change: '+5.3%', up: true },
  { label: 'Success Rate', value: '98.7%', change: '+0.5%', up: true },
];

const monthlyData = [
  { month: 'Jan', indian: 45000, international: 12000 },
  { month: 'Feb', indian: 52000, international: 15000 },
  { month: 'Mar', indian: 48000, international: 18000 },
  { month: 'Apr', indian: 61000, international: 22000 },
  { month: 'May', indian: 55000, international: 19000 },
  { month: 'Jun', indian: 67000, international: 25000 },
];

const topCountries = [
  { country: 'India', amount: '₹12,45,000', percentage: 50.7, flag: '🇮🇳' },
  { country: 'United States', amount: '$4,567', percentage: 22.3, flag: '🇺🇸' },
  { country: 'United Kingdom', amount: '£1,234', percentage: 8.5, flag: '🇬🇧' },
  { country: 'Germany', amount: '€2,345', percentage: 6.2, flag: '🇩🇪' },
  { country: 'Singapore', amount: 'S$1,890', percentage: 4.1, flag: '🇸🇬' },
];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState('6m');
  const maxVal = Math.max(...monthlyData.map(d => Math.max(d.indian, d.international)));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-800">Analytics</h1>
          <p className="text-gray-500 text-sm">Track your payment performance and insights.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-gray-100 rounded-xl p-1">
            {['7d', '1m', '3m', '6m', '1y'].map((p) => (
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
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card p-5"
          >
            <div className="text-sm text-gray-500 mb-1">{stat.label}</div>
            <div className="flex items-end gap-2">
              <div className="text-2xl font-bold text-navy-800">{stat.value}</div>
              <span className={`text-xs font-medium flex items-center gap-0.5 mb-1 ${stat.up ? 'text-emerald-600' : 'text-red-600'}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-navy-800">Revenue by Region</h3>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-brand-500" /> Indian</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-500" /> International</span>
            </div>
          </div>
          <div className="h-64">
            <div className="h-full flex items-end gap-3">
              {monthlyData.map((data, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex gap-1 items-end" style={{ height: '200px' }}>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(data.indian / maxVal) * 100}%` }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="flex-1 bg-brand-500 rounded-t-lg"
                    />
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(data.international / maxVal) * 100}%` }}
                      transition={{ delay: i * 0.1 + 0.05, duration: 0.5 }}
                      className="flex-1 bg-blue-500 rounded-t-lg"
                    />
                  </div>
                  <span className="text-xs text-gray-500">{data.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Countries */}
        <div className="card p-6">
          <h3 className="font-semibold text-navy-800 mb-4">Top Countries</h3>
          <div className="space-y-4">
            {topCountries.map((country, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xl">{country.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-navy-800">{country.country}</span>
                    <span className="text-sm text-gray-500">{country.percentage}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${country.percentage}%` }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="h-full bg-brand-500 rounded-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transaction Breakdown */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold text-navy-800 mb-4">Payment Methods</h3>
          <div className="space-y-3">
            {[
              { name: 'UPI', percentage: 45, amount: '₹11,05,555', color: 'bg-emerald-500' },
              { name: 'Cards', percentage: 31, amount: '$3,234', color: 'bg-blue-500' },
              { name: 'PayPal', percentage: 16, amount: '$1,680', color: 'bg-amber-500' },
              { name: 'Wallets', percentage: 8, amount: '₹1,96,543', color: 'bg-purple-500' },
            ].map((method, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${method.color}`} />
                <div className="flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-navy-800">{method.name}</span>
                    <span className="text-gray-500">{method.amount}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${method.percentage}%` }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className={`h-full ${method.color} rounded-full`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-navy-800 mb-4">Transaction Status</h3>
          <div className="space-y-3">
            {[
              { status: 'Successful', count: 3245, percentage: 93.9, color: 'bg-emerald-500' },
              { status: 'Pending', count: 123, percentage: 3.6, color: 'bg-amber-500' },
              { status: 'Failed', count: 67, percentage: 1.9, color: 'bg-red-500' },
              { status: 'Refunded', count: 21, percentage: 0.6, color: 'bg-purple-500' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${item.color}`} />
                <div className="flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-navy-800">{item.status}</span>
                    <span className="text-gray-500">{item.count.toLocaleString()} ({item.percentage}%)</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className={`h-full ${item.color} rounded-full`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
