'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Save, Loader2, Camera, Shield } from 'lucide-react';

export default function ProfilePage() {
  const [saving, setSaving] = useState(false);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-800">Profile</h1>
        <p className="text-gray-500 text-sm">Manage your personal information.</p>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-2xl bg-brand-100 flex items-center justify-center relative group">
            <span className="text-2xl font-bold text-brand-700">RS</span>
            <div className="absolute inset-0 bg-black/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
              <Camera className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-navy-800">Profile Photo</h3>
            <p className="text-sm text-gray-500">JPG, PNG or GIF. Max 2MB.</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="input-label">First Name</label>
              <input type="text" className="input-field" defaultValue="Rahul" />
            </div>
            <div>
              <label className="input-label">Last Name</label>
              <input type="text" className="input-field" defaultValue="Sharma" />
            </div>
          </div>
          <div>
            <label className="input-label">Email</label>
            <input type="email" className="input-field" defaultValue="rahul@example.com" />
          </div>
          <div>
            <label className="input-label">Phone</label>
            <input type="tel" className="input-field" defaultValue="+91 98765 43210" />
          </div>
          <div>
            <label className="input-label">Business Name</label>
            <input type="text" className="input-field" defaultValue="Sharma Enterprises" />
          </div>
          <button
            onClick={() => { setSaving(true); setTimeout(() => setSaving(false), 1500); }}
            disabled={saving}
            className="btn-primary !py-2.5"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save Changes</>}
          </button>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold text-navy-800 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-brand-500" />
          Account Security
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <div className="text-sm font-medium text-navy-800">Two-Factor Authentication</div>
              <div className="text-xs text-gray-500">Add an extra layer of security</div>
            </div>
            <button className="btn-secondary !py-2 !px-4 text-sm">Enable</button>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <div className="text-sm font-medium text-navy-800">Active Sessions</div>
              <div className="text-xs text-gray-500">2 devices logged in</div>
            </div>
            <button className="text-sm text-red-600 hover:text-red-700">View All</button>
          </div>
        </div>
      </div>
    </div>
  );
}
