import React from 'react'
import { useAuth } from '@/hooks/useAuth'
import { User, Mail, Shield, Calendar } from 'lucide-react'
import { formatDate } from '@/utils/dateUtils'

export default function ProfilePage() {
  const { user } = useAuth()

  const fields = [
    { label: 'Username', value: user?.username, icon: User },
    { label: 'Email', value: user?.email, icon: Mail },
    { label: 'Role', value: user?.role, icon: Shield },
  ]

  const fullName =
    user?.firstName && user?.lastName
      ? `${user.firstName} ${user.lastName}`
      : user?.username ?? 'User'

  const initials = user
    ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() ||
      user.username?.[0]?.toUpperCase() ||
      'U'
    : 'U'

  return (
    <div className="flex flex-col gap-6 max-w-xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
          <User className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">My Profile</h1>
          <p className="text-sm text-slate-500">Your account information</p>
        </div>
      </div>

      {/* Profile card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        {/* Avatar + name */}
        <div className="flex items-center gap-5 border-b border-slate-100 pb-6 mb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white text-xl font-bold">
            {initials}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">{fullName}</h2>
            <span className="mt-1 inline-flex rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
              {user?.role ?? 'Unknown'}
            </span>
          </div>
        </div>

        {/* Fields */}
        <div className="flex flex-col gap-4">
          {fields.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-400">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                  {label}
                </p>
                <p className="text-sm font-medium text-slate-700">{value ?? '—'}</p>
              </div>
            </div>
          ))}

          {/* Account status */}
          <div className="flex items-center gap-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-400">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                Account Status
              </p>
              <span
                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  user?.isActive
                    ? 'bg-green-50 text-green-700'
                    : 'bg-red-50 text-red-700'
                }`}
              >
                {user?.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
