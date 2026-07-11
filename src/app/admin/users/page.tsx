'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Filter, MoreVertical, Ban, CheckCircle2, Mail } from 'lucide-react';

const users = [
  { id: '1', name: 'Rahul Sharma', email: 'rahul@example.com', plan: 'Growth', status: 'active', transactions: 145, revenue: '₹2,45,000', joined: '2024-01-15' },
  { id: '2', name: 'John Smith', email: 'john@example.com', plan: 'Enterprise', status: 'active', transactions: 234, revenue: '$12,450', joined: '2024-02-20' },
  { id: '3', name: 'Priya Patel', email: 'priya@example.com', plan: 'Starter', status: 'active', transactions: 56, revenue: '₹45,000', joined: '2024-03-10' },
  { id: '4', name: 'Marie Dubois', email: 'marie@example.com', plan: 'Growth', status: 'suspended', transactions: 89, revenue: '€3,200', joined: '2024-04-05' },
  { id: '5', name: 'Amit Kumar', email: 'amit@example.com', plan: 'Enterprise', status: 'active', transactions: 312, revenue: '₹5,67,000', joined: '2024-01-25' },
];

export default function AdminUsersPage() {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800">User Management</h1>
        <p className="text-gray-500 text-sm">Manage platform users and their accounts.</p>
      </div>

      <div className="card p-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              className="input-field !pl-9 !py-2.5 text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/80">
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">User</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Plan</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Transactions</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Revenue</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Status</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr key={user.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center">
                      <span className="text-sm font-semibold text-brand-700">{user.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-navy-800">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4"><span className="badge bg-gray-100 text-gray-700">{user.plan}</span></td>
                <td className="px-6 py-4 text-sm text-gray-700">{user.transactions}</td>
                <td className="px-6 py-4 text-sm font-medium text-navy-800">{user.revenue}</td>
                <td className="px-6 py-4">
                  <span className={`badge ${user.status === 'active' ? 'badge-success' : 'badge-error'}`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-gray-100"><Mail className="w-4 h-4 text-gray-500" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-gray-100"><Ban className="w-4 h-4 text-red-500" /></button>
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
