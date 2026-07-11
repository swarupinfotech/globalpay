'use client';

import { useState } from 'react';
import { Search, Activity, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

const logs = [
  { id: '1', source: 'Razorpay', event: 'payment.captured', status: 'success', time: '2025-01-15 14:30:15', payload: '{"id":"pay_xxx","amount":2499}' },
  { id: '2', source: 'Stripe', event: 'payment_intent.succeeded', status: 'success', time: '2025-01-15 14:28:10', payload: '{"id":"pi_xxx","amount":14999}' },
  { id: '3', source: 'PayPal', event: 'PAYMENT.CAPTURED', status: 'success', time: '2025-01-15 14:25:05', payload: '{"id":"pp_xxx","amount":29999}' },
  { id: '4', source: 'Razorpay', event: 'payment.failed', status: 'error', time: '2025-01-15 14:22:00', payload: '{"id":"pay_yyy","error":"insufficient_funds"}' },
  { id: '5', source: 'Stripe', event: 'charge.refunded', status: 'warning', time: '2025-01-15 14:20:00', payload: '{"id":"ch_xxx","refunded":true}' },
];

export default function AdminLogsPage() {
  const [sourceFilter, setSourceFilter] = useState('all');

  const filtered = logs.filter(l => sourceFilter === 'all' || l.source === sourceFilter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800">Webhook Logs</h1>
        <p className="text-gray-500 text-sm">View all webhook events from payment gateways.</p>
      </div>

      <div className="card p-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search events..." className="input-field !pl-9 !py-2.5 text-sm" />
          </div>
          <select className="input-field !w-auto !py-2.5 text-sm" value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
            <option value="all">All Sources</option>
            <option value="Razorpay">Razorpay</option>
            <option value="Stripe">Stripe</option>
            <option value="PayPal">PayPal</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((log) => (
          <div key={log.id} className="card p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  log.status === 'success' ? 'bg-emerald-100' : log.status === 'error' ? 'bg-red-100' : 'bg-amber-100'
                }`}>
                  {log.status === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> :
                   log.status === 'error' ? <XCircle className="w-4 h-4 text-red-600" /> :
                   <AlertTriangle className="w-4 h-4 text-amber-600" />}
                </div>
                <div>
                  <span className="font-medium text-navy-800 text-sm">{log.source}</span>
                  <span className="text-gray-400 mx-2">•</span>
                  <span className="font-mono text-sm text-gray-600">{log.event}</span>
                </div>
              </div>
              <span className="text-xs text-gray-500">{log.time}</span>
            </div>
            <pre className="bg-gray-50 rounded-lg p-3 text-xs font-mono text-gray-600 overflow-x-auto">
              {log.payload}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
}
