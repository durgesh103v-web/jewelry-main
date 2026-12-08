'use client'

import React from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Header } from '@/components/layout/Header'
import { Settings, Shield, Server, Info } from 'lucide-react'

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <Header title="System Settings" />

      <main className="p-8 max-w-3xl space-y-6">
        {/* License Server */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Server className="w-4 h-4 text-amber-600" />
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">License Engine</h2>
          </div>
          <div className="text-xs text-slate-700 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">API Endpoint</span>
              <span className="font-mono font-semibold text-slate-900">
                {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Authentication</span>
              <span className="font-semibold text-emerald-700">JWT Bearer + Session Cookie</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">CSRF Protection</span>
              <span className="font-semibold text-emerald-700">X-Requested-With Header</span>
            </div>
          </div>
        </div>

        {/* Security Policy */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Shield className="w-4 h-4 text-amber-600" />
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Security Policy</h2>
          </div>
          <div className="text-xs text-slate-700 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Password Hashing</span>
              <span className="font-semibold text-slate-900">Argon2id</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Recovery Key Hashing</span>
              <span className="font-semibold text-slate-900">SHA-256</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">License Binding</span>
              <span className="font-semibold text-slate-900">Ed25519 Hardware Signature</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Admin Login Lockout</span>
              <span className="font-semibold text-slate-900">5 failed attempts → 15 min lock</span>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Info className="w-4 h-4 text-amber-600" />
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">About</h2>
          </div>
          <div className="text-xs text-slate-700 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Portal</span>
              <span className="font-semibold text-slate-900">Jewellery ERP — Super Admin</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Edition Support</span>
              <span className="font-semibold text-slate-900">BASIC · PROFESSIONAL · ENTERPRISE</span>
            </div>
          </div>
        </div>
      </main>
    </DashboardLayout>
  )
}
