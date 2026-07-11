'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, ArrowUpRight, IndianRupee, Globe, Users } from 'lucide-react';

export default function AdminAnalyticsPage() {
  const [period, setPeriod] = useState('6m');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-800">Platform Analytics</h1>
          <p className="text-gray-500 text-sm">Comprehensive analytics across the entire platform.</p>
        </div>
        <div className="flex items-center bg-gray-100 rounded-xl p-1">
          {['7d', '1m', '3m', '6m', '1y'].map((p) => (
            <button key={p} onClick={() => setPeriod(p)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${period === p ? 'bg-white text-navy-800 shadow-sm' : 'text-gray-500'}`}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Total GMV', value: '₹1,23,45,678', icon: IndianRupee, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Active Merchants', value: '2,845', icon: Users, color: 'bg-blue-50 text-blue-600' },
          { label: 'Countries', value: '42', icon: Globe, color: 'bg-purple-50 text-purple-600' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card p-5">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-navy-800">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="card p-6">
        <h3 className="font-semibold text-navy-800 mb-6">Transaction Volume</h3>
        <div className="h-64 flex items-end gap-2">
          {[30, 50, 35, 65, 45, 80, 60, 75, 50, 85, 55, 70].map((h, i) => (
            <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: i * 0.05, duration: 0.4 }}
              className="flex-1 bg-gradient-to-t from-brand-600 to-brand-400 rounded-t-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}
