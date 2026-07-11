'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings, Bell, Shield, Globe, Palette, Key, User, Mail, Save, Loader2
} from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [saving, setSaving] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'api', label: 'API Keys', icon: Key },
  ];

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800">Settings</h1>
        <p className="text-gray-500 text-sm">Manage your account and preferences.</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-48 flex-shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all text-left ${
                  activeTab === tab.id
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'general' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-6 space-y-6">
              <h3 className="font-semibold text-navy-800">General Settings</h3>
              
              <div>
                <label className="input-label">Business Name</label>
                <input type="text" className="input-field" defaultValue="My Business" />
              </div>
              <div>
                <label className="input-label">Email</label>
                <input type="email" className="input-field" defaultValue="business@example.com" />
              </div>
              <div>
                <label className="input-label">Phone</label>
                <input type="tel" className="input-field" defaultValue="+91 98765 43210" />
              </div>
              <div>
                <label className="input-label">Currency</label>
                <select className="input-field" defaultValue="INR">
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                </select>
              </div>
              <div>
                <label className="input-label">Timezone</label>
                <select className="input-field" defaultValue="Asia/Kolkata">
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                  <option value="America/New_York">America/New_York (EST)</option>
                  <option value="Europe/London">Europe/London (GMT)</option>
                </select>
              </div>
              <button onClick={handleSave} disabled={saving} className="btn-primary !py-2.5">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save Changes</>}
              </button>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-6 space-y-6">
              <h3 className="font-semibold text-navy-800">Notification Preferences</h3>
              {[
                { label: 'Payment Received', desc: 'Get notified when a payment is received', enabled: true },
                { label: 'Payment Failed', desc: 'Get notified when a payment fails', enabled: true },
                { label: 'Refund Request', desc: 'Get notified on refund requests', enabled: true },
                { label: 'Daily Summary', desc: 'Receive daily transaction summary', enabled: false },
                { label: 'Security Alerts', desc: 'Get notified of suspicious activity', enabled: true },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <div className="font-medium text-navy-800 text-sm">{item.label}</div>
                    <div className="text-xs text-gray-500">{item.desc}</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked={item.enabled} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500" />
                  </label>
                </div>
              ))}
              <button onClick={handleSave} disabled={saving} className="btn-primary !py-2.5">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save Preferences</>}
              </button>
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-6 space-y-6">
              <h3 className="font-semibold text-navy-800">Security Settings</h3>
              <div>
                <label className="input-label">Current Password</label>
                <input type="password" className="input-field" placeholder="Enter current password" />
              </div>
              <div>
                <label className="input-label">New Password</label>
                <input type="password" className="input-field" placeholder="Enter new password" />
              </div>
              <div>
                <label className="input-label">Confirm New Password</label>
                <input type="password" className="input-field" placeholder="Confirm new password" />
              </div>
              <button onClick={handleSave} disabled={saving} className="btn-primary !py-2.5">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Shield className="w-4 h-4" /> Update Password</>}
              </button>
            </motion.div>
          )}

          {activeTab === 'api' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-6 space-y-6">
              <h3 className="font-semibold text-navy-800">API Keys</h3>
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-700">
                Keep your API keys secure. Do not share them publicly or commit them to version control.
              </div>
              <div>
                <label className="input-label">Live API Key</label>
                <div className="flex gap-2">
                  <input type="password" className="input-field flex-1" defaultValue="sk_live_xxxxxxxxxxxx" readOnly />
                  <button className="btn-secondary !py-2 !px-4 text-sm">Copy</button>
                </div>
              </div>
              <div>
                <label className="input-label">Test API Key</label>
                <div className="flex gap-2">
                  <input type="text" className="input-field flex-1" defaultValue="sk_test_xxxxxxxxxxxx" readOnly />
                  <button className="btn-secondary !py-2 !px-4 text-sm">Copy</button>
                </div>
              </div>
              <div>
                <label className="input-label">Webhook Secret</label>
                <div className="flex gap-2">
                  <input type="password" className="input-field flex-1" defaultValue="whsec_xxxxxxxxxxxx" readOnly />
                  <button className="btn-secondary !py-2 !px-4 text-sm">Regenerate</button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
