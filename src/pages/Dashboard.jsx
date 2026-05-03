import React from 'react'
import { useAuth } from '@/hooks/useAuth'
import { LayoutDashboard, ShieldCheck, FileText } from 'lucide-react'

export default function Dashboard() {
  const { user, permittedPages } = useAuth()

  const fullName =
    user?.firstName && user?.lastName
      ? `${user.firstName} ${user.lastName}`
      : user?.username ?? 'User'

  const stats = [
    {
      label: 'Your Role',
      value: user?.role ?? '—',
      icon: ShieldCheck,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Accessible Pages',
      value: permittedPages.length,
      icon: FileText,
      color: 'bg-indigo-50 text-indigo-600',
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
          <LayoutDashboard className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-500">
            Welcome back, <span className="font-semibold text-blue-700">{fullName}</span>
          </p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.color}`}>
              <s.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                {s.label}
              </p>
              <p className="text-2xl font-bold text-slate-800">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick access links */}
      {permittedPages.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold text-slate-700 uppercase tracking-wide">
            Your Access
          </h2>
          <div className="flex flex-wrap gap-2">
            {permittedPages.map((page) => (
              <span
                key={page.pageId}
                className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700"
              >
                {page.pageName}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
