'use client'

import React, { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Header } from '@/components/layout/Header'
import { adminApi } from '@/lib/api'
import { History, ChevronLeft, ChevronRight, Search } from 'lucide-react'

const ACTION_OPTIONS = [
  '', 'ADMIN_LOGIN_SUCCESS', 'ADMIN_LOGIN_FAILED', 'ADMIN_LOGOUT',
  'SHOP_CREATE', 'SHOP_ACTIVE', 'SHOP_SUSPENDED', 'SHOP_ARCHIVED', 'SHOP_UPDATE',
  'OWNER_PASSWORD_RESET', 'OWNER_DELETED', 'RECOVERY_KEY_ROTATED', 'OWNER_CREDENTIAL_BUNDLE_REISSUED', 'CREDENTIAL_ROTATION',
  'MACHINE_BINDING_RESET', 'LICENSE_ACTIVE', 'LICENSE_AVAILABLE',
  'LICENSE_SUSPENDED', 'LICENSE_REVOKED', 'LICENSE_DELETED'
]

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [actionFilter, setActionFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadLogs = async (p = page, action = actionFilter) => {
    try {
      setLoading(true)
      setError('')
      const res = await adminApi.getAuditLogs({ page: p, limit: 25, action: action || undefined })
      if (res.success) {
        setLogs(res.logs)
        setTotal(res.total)
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load audit logs.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLogs(page, actionFilter)
  }, [page, actionFilter])

  return (
    <DashboardLayout>
      <Header title="Administrative Audit Trail" />

      <main className="p-8 space-y-6 max-w-7xl">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="text-xs text-slate-500 font-semibold">
            Total events: <span className="font-bold text-slate-900">{total}</span>
          </div>
          <select
            value={actionFilter}
            onChange={(e) => { setActionFilter(e.target.value); setPage(1) }}
            className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 outline-none max-w-xs"
          >
            <option value="">All Actions</option>
            {ACTION_OPTIONS.filter(Boolean).map((a) => (
              <option key={a} value={a}>{a.replace(/_/g, ' ')}</option>
            ))}
          </select>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 text-xs text-rose-700 font-semibold">
            {error}
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-6">Timestamp</th>
                  <th className="py-3.5 px-6">Action</th>
                  <th className="py-3.5 px-6">Target</th>
                  <th className="py-3.5 px-6">Actor</th>
                  <th className="py-3.5 px-6">IP Address</th>
                  <th className="py-3.5 px-6">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">Loading audit events...</td>
                  </tr>
                ) : logs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">No audit events found.</td>
                  </tr>
                ) : (
                  logs.map((log) => (
                    <tr key={log._id} className="hover:bg-slate-50/60">
                      <td className="py-3 px-6 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString()}
                      </td>
                      <td className="py-3 px-6">
                        <span className={`font-bold text-[11px] ${
                          log.action?.includes('FAILED') || log.action?.includes('REVOKED') || log.action?.includes('DELETED')
                            ? 'text-rose-700'
                            : log.action?.includes('SUSPENDED') || log.action?.includes('ARCHIVED')
                            ? 'text-amber-700'
                            : 'text-emerald-700'
                        }`}>
                          {log.action?.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="py-3 px-6 text-[11px] text-slate-700">
                        <span className="font-semibold">{log.targetType}</span>
                        {log.targetId && (
                          <span className="font-mono text-slate-500 block">{log.targetId}</span>
                        )}
                      </td>
                      <td className="py-3 px-6 font-semibold text-slate-700">
                        {log.adminUsername || <span className="text-slate-400">System</span>}
                      </td>
                      <td className="py-3 px-6 font-mono text-[11px] text-slate-500">
                        {log.ipAddress || '—'}
                      </td>
                      <td className="py-3 px-6 text-[11px] text-slate-500 max-w-xs truncate">
                        {log.details ? JSON.stringify(log.details) : '—'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-slate-200/80 bg-slate-50/50 flex items-center justify-between text-xs text-slate-500">
            <div>Showing {logs.length} of {total} events</div>
            <div className="flex items-center gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg border border-slate-200 bg-white disabled:opacity-40 hover:bg-slate-50"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-semibold px-2">Page {page}</span>
              <button
                disabled={logs.length < 25}
                onClick={() => setPage((p) => p + 1)}
                className="p-1.5 rounded-lg border border-slate-200 bg-white disabled:opacity-40 hover:bg-slate-50"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </DashboardLayout>
  )
}
