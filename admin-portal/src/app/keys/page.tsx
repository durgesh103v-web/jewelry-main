'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Header } from '@/components/layout/Header'
import { adminApi } from '@/lib/api'
import { LicenseRecord } from '@/types'
import {
  Key,
  Search,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Trash2,
  AlertTriangle,
  X
} from 'lucide-react'

export default function ProductKeysPage() {
  const [licenses, setLicenses] = useState<LicenseRecord[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<LicenseRecord | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  const loadData = async () => {
    try {
      setLoading(true)
      const res = await adminApi.getLicenses({
        page,
        limit: 15,
        search: search.trim() || undefined
      })
      if (res.success) {
        setLicenses(res.licenses)
        setTotal(res.total)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [page])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (page !== 1) {
      setPage(1) // triggers the effect which calls loadData
    } else {
      loadData() // already page 1, trigger manually
    }
  }

  const handleDeleteClick = (lic: LicenseRecord) => {
    setDeleteError('')
    setDeleteTarget(lic)
  }

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return
    try {
      setDeleting(true)
      setDeleteError('')
      await adminApi.deleteLicense(deleteTarget._id)
      setDeleteTarget(null)
      loadData()
    } catch (err: any) {
      setDeleteError(err?.message || 'Failed to delete product key.')
    } finally {
      setDeleting(false)
    }
  }

  const canDelete = (lic: LicenseRecord) =>
    ['AVAILABLE', 'REVOKED', 'EXPIRED'].includes(lic.status)

  return (
    <DashboardLayout>
      <Header title="Product Key Registry" />

      <main className="p-8 space-y-6 max-w-7xl">
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <form
            onSubmit={handleSearchSubmit}
            className="flex-1 max-w-md relative"
          >
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search product keys, shop name, or ID..."
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
            />
          </form>

          <Link
            href="/shops/create"
            className="h-10 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5"
          >
            <Key className="w-4 h-4" />
            <span>Issue New Product Key</span>
          </Link>
        </div>

        {/* Keys Table */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-6">Product Key (Masked)</th>
                  <th className="py-3.5 px-6">Showroom Node</th>
                  <th className="py-3.5 px-6">Edition</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6">Hardware Machine</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      Loading product keys...
                    </td>
                  </tr>
                ) : licenses.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      No matching keys found.
                    </td>
                  </tr>
                ) : (
                  licenses.map((lic) => (
                    <tr key={lic._id} className="hover:bg-slate-50/60">
                      <td className="py-4 px-6 font-mono font-bold text-sky-800">
                        {lic.productKeyMasked}
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-bold text-slate-900 block">{lic.shopId?.shopName || 'Unassigned'}</span>
                        <span className="font-mono text-[11px] text-amber-600 font-semibold">{lic.shopId?.shopId || 'N/A'}</span>
                      </td>
                      <td className="py-4 px-6 font-bold text-slate-700">
                        {lic.edition}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          lic.status === 'ACTIVE'
                            ? 'bg-emerald-100 text-emerald-700'
                            : lic.status === 'AVAILABLE'
                            ? 'bg-sky-100 text-sky-700'
                            : lic.status === 'REVOKED'
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {lic.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-mono text-slate-700 text-[11px]">
                        {lic.boundMachineId ? lic.boundMachineId.slice(0, 16) + '...' : 'Unbound'}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/licenses/${lic._id}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs"
                          >
                            <span>Manage</span>
                            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                          </Link>
                          <button
                            onClick={() => handleDeleteClick(lic)}
                            disabled={!canDelete(lic)}
                            title={
                              canDelete(lic)
                                ? 'Delete this product key'
                                : 'Revoke the license before deleting'
                            }
                            className="p-1.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-slate-200/80 bg-slate-50/50 flex items-center justify-between text-xs text-slate-500">
            <div>
              Showing {licenses.length} of {total} product keys
            </div>
            <div className="flex items-center gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg border border-slate-200 bg-white disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-semibold px-2">Page {page}</span>
              <button
                disabled={licenses.length < 15}
                onClick={() => setPage((p) => p + 1)}
                className="p-1.5 rounded-lg border border-slate-200 bg-white disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md mx-4 p-6 space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-rose-600" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Delete Product Key</h2>
                  <p className="text-xs text-slate-500 mt-0.5">This action cannot be undone.</p>
                </div>
              </div>
              <button
                onClick={() => setDeleteTarget(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Key Info */}
            <div className="bg-slate-50 rounded-xl p-4 space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Product Key</span>
                <span className="font-mono font-bold text-sky-800">{deleteTarget.productKeyMasked}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Showroom</span>
                <span className="font-semibold text-slate-700">{deleteTarget.shopId?.shopName || 'Unassigned'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status</span>
                <span className="font-bold text-rose-700">{deleteTarget.status}</span>
              </div>
            </div>

            <p className="text-xs text-slate-600">
              The product key record will be permanently removed from the registry. The linked showroom entry will be preserved.
            </p>

            {deleteError && (
              <div className="bg-rose-50 border border-rose-200 rounded-lg px-3 py-2 text-xs text-rose-700 font-semibold">
                {deleteError}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                disabled={deleting}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm disabled:opacity-60 flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {deleting ? 'Deleting...' : 'Delete Key'}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
