'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Globe, CreditCard, Lock, Loader2, CheckCircle2, ArrowRight,
  Shield, DollarSign
} from 'lucide-react';

const currencies = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
];

const paymentMethods = [
  { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, description: 'Visa, Mastercard, Amex' },
  { id: 'paypal', name: 'PayPal', icon: Globe, description: 'Pay with PayPal account' },
  { id: 'apple_pay', name: 'Apple Pay', icon: Globe, description: 'Quick checkout with Apple' },
  { id: 'google_pay', name: 'Google Pay', icon: Globe, description: 'Pay with Google' },
];

export default function InternationalPaymentsPage() {
  const [form, setForm] = useState({
    amount: '',
    currency: 'USD',
    method: 'card',
    customerName: '',
    customerEmail: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/payments/international', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: parseFloat(form.amount),
          currency: form.currency,
          method: form.method,
          customerName: form.customerName,
          customerEmail: form.customerEmail,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStep(3);
      }
    } catch {
      alert('Network error');
    } finally {
      setLoading(false);
    }
  };

  const selectedCurrency = currencies.find(c => c.code === form.currency);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800">International Payments</h1>
        <p className="text-gray-500 text-sm">Accept card payments, PayPal, and digital wallets worldwide.</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {[
          { num: 1, label: 'Payment Method' },
          { num: 2, label: 'Details' },
          { num: 3, label: 'Confirm' },
        ].map((s, i) => (
          <div key={s.num} className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
              step >= s.num ? 'bg-brand-500 text-white' : 'bg-gray-100 text-gray-400'
            }`}>
              {step > s.num ? <CheckCircle2 className="w-5 h-5" /> : s.num}
            </div>
            <span className={`text-sm font-medium ${step >= s.num ? 'text-navy-800' : 'text-gray-400'}`}>{s.label}</span>
            {i < 2 && <div className={`w-12 h-px ${step > s.num ? 'bg-brand-500' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card p-6">
              <h3 className="font-semibold text-navy-800 mb-4">Select Payment Method</h3>
              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setForm({ ...form, method: method.id })}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                      form.method === method.id
                        ? 'border-brand-500 bg-brand-50'
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      form.method === method.id ? 'bg-brand-100 text-brand-600' : 'bg-gray-100 text-gray-500'
                    }`}>
                      <method.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-medium text-navy-800">{method.name}</div>
                      <div className="text-sm text-gray-500">{method.description}</div>
                    </div>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(2)} className="btn-primary w-full mt-6">
                Continue <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card p-6">
              <h3 className="font-semibold text-navy-800 mb-4">Payment Details</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Amount</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">{selectedCurrency?.symbol}</span>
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
                    <label className="input-label">Currency</label>
                    <select
                      className="input-field"
                      value={form.currency}
                      onChange={(e) => setForm({ ...form, currency: e.target.value })}
                    >
                      {currencies.map((c) => (
                        <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="input-label">Full Name</label>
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
                  <label className="input-label">Email</label>
                  <input
                    type="email"
                    className="input-field"
                    placeholder="john@example.com"
                    value={form.customerEmail}
                    onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                    required
                  />
                </div>

                {form.method === 'card' && (
                  <>
                    <div>
                      <label className="input-label">Card Number</label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          className="input-field !pl-10"
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          value={form.cardNumber}
                          onChange={(e) => {
                            const v = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
                            setForm({ ...form, cardNumber: v });
                          }}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="input-label">Expiry</label>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="MM/YY"
                          maxLength={5}
                          value={form.cardExpiry}
                          onChange={(e) => setForm({ ...form, cardExpiry: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <label className="input-label">CVC</label>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="123"
                          maxLength={4}
                          value={form.cardCvc}
                          onChange={(e) => setForm({ ...form, cardCvc: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="btn-secondary flex-1 !py-3">
                    Back
                  </button>
                  <button type="submit" disabled={loading} className="btn-primary flex-1 !py-3">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                      <>Pay {selectedCurrency?.symbol}{parseFloat(form.amount || '0').toFixed(2)} <ArrowRight className="w-5 h-5" /></>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-navy-800 mb-2">Payment Initiated!</h3>
              <p className="text-gray-500 mb-6">Your payment is being processed. You will receive a confirmation email shortly.</p>
              <button onClick={() => { setStep(1); setForm({ amount: '', currency: 'USD', method: 'card', customerName: '', customerEmail: '', cardNumber: '', cardExpiry: '', cardCvc: '' }); }} className="btn-primary">
                Make Another Payment
              </button>
            </motion.div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <div className="card p-6 sticky top-24">
            <h3 className="font-semibold text-navy-800 mb-4">Order Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Payment Method</span>
                <span className="font-medium text-navy-800">{paymentMethods.find(m => m.id === form.method)?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Currency</span>
                <span className="font-medium text-navy-800">{form.currency}</span>
              </div>
              {form.amount && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Amount</span>
                  <span className="font-bold text-navy-800 text-lg">{selectedCurrency?.symbol}{parseFloat(form.amount).toFixed(2)}</span>
                </div>
              )}
              <div className="pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Lock className="w-3 h-3" />
                  <span>256-bit SSL encrypted</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                  <Shield className="w-3 h-3" />
                  <span>PCI DSS compliant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
