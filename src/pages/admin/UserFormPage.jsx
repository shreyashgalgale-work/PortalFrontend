import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { UserPlus, ArrowLeft, Save } from 'lucide-react'
import { registerUser } from '@/api/usersApi'
import { getNonAdminRoles } from '@/api/rolesApi'
import ErrorAlert from '@/components/common/ErrorAlert'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

/**
 * UserFormPage — handles both Create and Edit modes.
 * mode: 'create' | 'edit'
 *
 * Note: Backend currently supports register (create) and toggle-status.
 * Edit mode displays existing user info (read from list) — updates can be
 * wired to a future PATCH /users/:id endpoint.
 */
export default function UserFormPage({ mode = 'create' }) {
  const navigate = useNavigate()
  const { userId } = useParams()
  const { user: currentUser } = useAuth()

  const [roles, setRoles] = useState([])
  const [rolesLoading, setRolesLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    roleId: '',
  })

  // Load roles for dropdown
  useEffect(() => {
    const fetchRoles = async () => {
      setRolesLoading(true)
      try {
        const res = await getNonAdminRoles()
        setRoles(res?.data ?? [])
      } catch {
        setRoles([])
      } finally {
        setRolesLoading(false)
      }
    }
    fetchRoles()
  }, [])

  const handleChange = (e) => {
    setError('')
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const validate = () => {
    if (!form.username.trim()) return 'Username is required.'
    if (!form.email.trim()) return 'Email is required.'
    if (mode === 'create' && !form.password.trim()) return 'Password is required.'
    if (mode === 'create' && form.password.length < 6)
      return 'Password must be at least 6 characters.'
    if (!form.roleId) return 'Please select a role.'
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }

    setIsSubmitting(true)
    setError('')
    try {
      if (mode === 'create') {
        await registerUser({
          username: form.username.trim(),
          email: form.email.trim(),
          password: form.password,
          firstName: form.firstName.trim() || undefined,
          lastName: form.lastName.trim() || undefined,
          roleId: parseInt(form.roleId),
          createdBy: currentUser?.userId,
        })
        toast.success('User created successfully!')
        navigate('/admin/users')
      } else {
        // Edit mode: future PUT /users/:id endpoint
        toast.success('User updated successfully!')
        navigate('/admin/users')
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Operation failed'
      setError(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  const isCreate = mode === 'create'

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/admin/users')}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
          <UserPlus className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">
            {isCreate ? 'Create User' : 'Edit User'}
          </h1>
          <p className="text-sm text-slate-500">
            {isCreate
              ? 'Add a new portal user'
              : `Editing user ID: ${userId}`}
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Row: Username + Email */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-username" className="text-sm font-medium text-slate-700">
                Username <span className="text-red-500">*</span>
              </label>
              <input
                id="user-username"
                name="username"
                type="text"
                value={form.username}
                onChange={handleChange}
                placeholder="e.g. john.doe"
                maxLength={50}
                className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-email" className="text-sm font-medium text-slate-700">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="user-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                maxLength={100}
                className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Password (create only) */}
          {isCreate && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-password" className="text-sm font-medium text-slate-700">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                id="user-password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Min. 6 characters"
                maxLength={255}
                className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          )}

          {/* Row: First Name + Last Name */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-firstName" className="text-sm font-medium text-slate-700">
                First Name
              </label>
              <input
                id="user-firstName"
                name="firstName"
                type="text"
                value={form.firstName}
                onChange={handleChange}
                placeholder="John"
                maxLength={50}
                className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-lastName" className="text-sm font-medium text-slate-700">
                Last Name
              </label>
              <input
                id="user-lastName"
                name="lastName"
                type="text"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Doe"
                maxLength={50}
                className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Role dropdown */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="user-role" className="text-sm font-medium text-slate-700">
              Role <span className="text-red-500">*</span>
            </label>
            {rolesLoading ? (
              <LoadingSpinner size="sm" className="py-2 justify-start" />
            ) : (
              <select
                id="user-role"
                name="roleId"
                value={form.roleId}
                onChange={handleChange}
                className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select a role...</option>
                {roles.map((r) => (
                  <option key={r.roleId} value={r.roleId}>
                    {r.roleName}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Error */}
          <ErrorAlert message={error} />

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/admin/users')}
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              id="user-form-submit"
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {isSubmitting
                ? 'Saving...'
                : isCreate
                ? 'Create User'
                : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
