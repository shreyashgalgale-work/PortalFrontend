import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShieldCheck, Plus } from 'lucide-react'
import { getAllRoles } from '@/api/rolesApi'
import DataTable from '@/components/common/DataTable'
import ErrorAlert from '@/components/common/ErrorAlert'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { formatDate } from '@/utils/dateUtils'
import { cn } from '@/utils/cn'

export default function RoleManagementPage() {
  const navigate = useNavigate()
  const [roles, setRoles] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchRoles = async () => {
    setIsLoading(true)
    setError('')
    try {
      const res = await getAllRoles()
      setRoles(res?.data ?? [])
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch roles')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchRoles()
  }, [])

  const COLUMNS = [
    { key: 'roleName', header: 'Role Name' },
    {
      key: 'roleDescription',
      header: 'Description',
      render: (v) => v || <span className="text-slate-400 text-xs italic">No description</span>,
    },
    {
      key: 'pageCount',
      header: 'Pages',
      render: (v) => (
        <span className="inline-flex rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
          {v}
        </span>
      ),
    },
    {
      key: 'isActive',
      header: 'Status',
      render: (v) => (
        <span
          className={cn(
            'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
            v ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          )}
        >
          {v ? 'Active' : 'Inactive'}
        </span>
      ),
    },
    { key: 'createdBy', header: 'Created By', render: (v) => v || '—' },
    { key: 'createdAt', header: 'Created At', render: (v) => formatDate(v) },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Role Management</h1>
            <p className="text-sm text-slate-500">Define roles and their page permissions</p>
          </div>
        </div>
        <button
          id="create-role-btn"
          onClick={() => navigate('/admin/roles/create')}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Create Role
        </button>
      </div>

      {/* Error */}
      <ErrorAlert message={error} />

      {/* Table */}
      {isLoading ? (
        <LoadingSpinner size="lg" className="py-20" />
      ) : (
        <DataTable
          columns={COLUMNS}
          data={roles}
          isLoading={false}
          emptyMessage="No roles found."
        />
      )}
    </div>
  )
}
