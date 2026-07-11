'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Smartphone, QrCode, Copy, Download, CheckCircle2, ArrowRight,
  Loader2, RefreshCw, IndianRupee, Link2, ExternalLink
} from 'lucide-react';

export default function IndianPaymentsPage() {
  const [form, setForm] = useState({
    amount: '',
    purpose: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copied, setCopied] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/payments/upi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: parseFloat(form.amount),
          currency: 'INR',
          purpose: form.purpose,
          customerName: form.customerName,
          customerEmail: form.customerEmail || undefined,
          customerPhone: form.customerPhone || undefined,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setResult(data.data);
      } else {
        alert(data.error || 'Failed to create payment');
      }
    } catch {
      alert('Network error');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(''), 2000);
  };

  const downloadQR = () => {
    if (!result?.qrCode) return;
    const link = document.createElement('a');
    link.download = `UPI-QR-${result.referenceId}.png`;
    link.href = result.qrCode;
    link.click();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800">Indian UPI Payments</h1>
        <p className="text-gray-500 text-sm">Generate UPI QR codes, payment links, and process payments.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Payment Form */}
        <div className="lg:col-span-2 card p-6">
          <h3 className="font-semibold text-navy-800 mb-4 flex items-center gap-2">
            <IndianRupee className="w-5 h-5 text-brand-500" />
            Create Payment
          </h3>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="input-label">Amount (INR)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>
                <input
                  type="number"
                  className="input-field !pl-8"
                  placeholder="0.00"
                  min="1"
                  step="0.01"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label className="input-label">Purpose</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g., Product Purchase"
                value={form.purpose}
                onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="input-label">Customer Name</label>
              <input
                type="text"
                className="input-field"
                placeholder="John Doe"
                value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="input-label">Email (Optional)</label>
              <input
                type="email"
                className="input-field"
                placeholder="john@example.com"
                value={form.customerEmail}
                onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
              />
            </div>

            <div>
              <label className="input-label">Phone (Optional)</label>
              <input
                type="tel"
                className="input-field"
                placeholder="+91 98765 43210"
                value={form.customerPhone}
                onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Generate QR Code
                  <QrCode className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* QR Code & Details */}
        <div className="lg:col-span-3 space-y-4">
          {result ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-navy-800">Payment Details</h3>
                <span className="badge-warning">Pending</span>
              </div>

              {/* QR Code */}
              <div className="flex justify-center mb-6">
                <div className="bg-white p-4 rounded-2xl border-2 border-gray-100 shadow-sm">
                  <img src={result.qrCode} alt="UPI QR Code" className="w-64 h-64" />
                </div>
              </div>

              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-navy-800 mb-1">₹{result.amount.toLocaleString('en-IN')}</div>
                <div className="text-sm text-gray-500">Reference: {result.referenceId}</div>
              </div>

              {/* Payment Options */}
              <div className="space-y-3">
                {/* UPI ID */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <div className="text-xs text-gray-500">UPI ID</div>
                    <div className="text-sm font-medium text-navy-800 font-mono">{result.upiId}</div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(result.upiId, 'upiId')}
                    className="p-2 rounded-lg hover:bg-white transition-colors"
                  >
                    {copied === 'upiId' ? (
                      <CheckCircle2 className="w-4 h-4 text-brand-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>

                {/* UPI Link */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-gray-500">Payment Link</div>
                    <div className="text-sm font-medium text-brand-600 font-mono truncate">{result.upiLink.substring(0, 40)}...</div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(result.upiLink, 'upiLink')}
                    className="p-2 rounded-lg hover:bg-white transition-colors flex-shrink-0"
                  >
                    {copied === 'upiLink' ? (
                      <CheckCircle2 className="w-4 h-4 text-brand-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>

                {/* Supported Apps */}
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="text-xs text-gray-500 mb-2">Supported UPI Apps</div>
                  <div className="flex flex-wrap gap-2">
                    {['PhonePe', 'Google Pay', 'Paytm', 'BHIM', 'Other UPI'].map((app) => (
                      <span key={app} className="px-3 py-1.5 bg-white rounded-lg text-xs font-medium text-gray-700 border border-gray-200">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-6">
                <button onClick={downloadQR} className="btn-secondary flex-1 !py-2.5 text-sm">
                  <Download className="w-4 h-4" /> Download QR
                </button>
                <button className="btn-primary flex-1 !py-2.5 text-sm">
                  <ExternalLink className="w-4 h-4" /> Share Link
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="card p-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center mx-auto mb-4">
                <QrCode className="w-8 h-8 text-brand-500" />
              </div>
              <h3 className="font-semibold text-navy-800 mb-2">No Payment Created</h3>
              <p className="text-sm text-gray-500">Fill in the form and generate a UPI QR code to receive payments.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
