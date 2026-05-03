import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, Plus, UserCheck, UserX, Pencil } from 'lucide-react'
import { getAllUsers, toggleUserStatus } from '@/api/usersApi'
import DataTable from '@/components/common/DataTable'
import ErrorAlert from '@/components/common/ErrorAlert'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { formatDate } from '@/utils/dateUtils'
import { cn } from '@/utils/cn'
import toast from 'react-hot-toast'

export default function UserManagementPage() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  // Toggle status confirmation dialog
  const [toggleDialog, setToggleDialog] = useState({
    open: false,
    user: null,
    isLoading: false,
  })

  const fetchUsers = async () => {
    setIsLoading(true)
    setError('')
    try {
      const res = await getAllUsers()
      setUsers(res?.data ?? [])
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch users')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleToggleConfirm = async () => {
    const { user } = toggleDialog
    setToggleDialog((prev) => ({ ...prev, isLoading: true }))
    try {
      await toggleUserStatus(user.id)
      toast.success(
        user.isActive ? 'User deactivated successfully' : 'User activated successfully'
      )
      setToggleDialog({ open: false, user: null, isLoading: false })
      fetchUsers()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to toggle user status')
      setToggleDialog((prev) => ({ ...prev, isLoading: false }))
    }
  }

  const COLUMNS = [
    { key: 'username', header: 'Username' },
    { key: 'email', header: 'Email' },
    {
      key: 'firstName',
      header: 'Full Name',
      render: (_, row) =>
        `${row.firstName ?? ''} ${row.lastName ?? ''}`.trim() || '—',
    },
    { key: 'role', header: 'Role' },
    {
      key: 'isActive',
      header: 'Status',
      render: (v) => (
        <span
          className={cn(
            'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
            v
              ? 'bg-green-50 text-green-700'
              : 'bg-red-50 text-red-700'
          )}
        >
          {v ? 'Active' : 'Inactive'}
        </span>
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (v) => formatDate(v),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <button
            id={`edit-user-${row.id}`}
            onClick={() => navigate(`/admin/users/edit/${row.id}`)}
            className="flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 transition hover:bg-blue-100"
          >
            <Pencil className="h-3 w-3" />
            Edit
          </button>
          <button
            id={`toggle-user-${row.id}`}
            onClick={() =>
              setToggleDialog({ open: true, user: row, isLoading: false })
            }
            className={cn(
              'flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition',
              row.isActive
                ? 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
                : 'border-green-200 bg-green-50 text-green-700 hover:bg-green-100'
            )}
          >
            {row.isActive ? (
              <>
                <UserX className="h-3 w-3" />
                Deactivate
              </>
            ) : (
              <>
                <UserCheck className="h-3 w-3" />
                Activate
              </>
            )}
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">User Management</h1>
            <p className="text-sm text-slate-500">Manage portal users and their status</p>
          </div>
        </div>
        <button
          id="create-user-btn"
          onClick={() => navigate('/admin/users/create')}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Create User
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
          data={users}
          isLoading={false}
          emptyMessage="No users found."
        />
      )}

      {/* Toggle status confirm dialog */}
      <ConfirmDialog
        open={toggleDialog.open}
        title={
          toggleDialog.user?.isActive ? 'Deactivate User?' : 'Activate User?'
        }
        description={`Are you sure you want to ${
          toggleDialog.user?.isActive ? 'deactivate' : 'activate'
        } the user "${toggleDialog.user?.username}"?`}
        confirmLabel={toggleDialog.user?.isActive ? 'Deactivate' : 'Activate'}
        confirmVariant={toggleDialog.user?.isActive ? 'danger' : 'primary'}
        onConfirm={handleToggleConfirm}
        onCancel={() =>
          setToggleDialog({ open: false, user: null, isLoading: false })
        }
        isLoading={toggleDialog.isLoading}
      />
    </div>
  )
}
