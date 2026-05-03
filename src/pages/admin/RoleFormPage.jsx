import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShieldPlus, ArrowLeft, Save } from 'lucide-react'
import { createRole } from '@/api/rolesApi'
import { getAllPages } from '@/api/pagesApi'
import ErrorAlert from '@/components/common/ErrorAlert'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

export default function RoleFormPage() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const [pages, setPages] = useState([])
  const [pagesLoading, setPagesLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    roleName: '',
    roleDescription: '',
  })
  const [selectedPageIds, setSelectedPageIds] = useState(new Set())

  // Fetch all available pages for checkbox selection
  useEffect(() => {
    const fetchPages = async () => {
      setPagesLoading(true)
      try {
        const res = await getAllPages()
        setPages(res?.data ?? [])
      } catch {
        setPages([])
      } finally {
        setPagesLoading(false)
      }
    }
    fetchPages()
  }, [])

  const handleFieldChange = (e) => {
    setError('')
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handlePageToggle = (pageId) => {
    setSelectedPageIds((prev) => {
      const next = new Set(prev)
      if (next.has(pageId)) {
        next.delete(pageId)
      } else {
        next.add(pageId)
      }
      return next
    })
  }

  const handleSelectAll = () => {
    if (selectedPageIds.size === pages.length) {
      setSelectedPageIds(new Set())
    } else {
      setSelectedPageIds(new Set(pages.map((p) => p.pageId)))
    }
  }

  const validate = () => {
    if (!form.roleName.trim()) return 'Role name is required.'
    if (selectedPageIds.size === 0) return 'Please select at least one page.'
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
      await createRole({
        roleName: form.roleName.trim(),
        roleDescription: form.roleDescription.trim() || undefined,
        pageIds: Array.from(selectedPageIds),
        createdBy: user?.username,
      })
      toast.success('Role created successfully!')
      navigate('/admin/roles')
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to create role'
      setError(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  const allSelected = pages.length > 0 && selectedPageIds.size === pages.length
  const someSelected = selectedPageIds.size > 0 && selectedPageIds.size < pages.length

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/admin/roles')}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <ShieldPlus className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">Create Role</h1>
          <p className="text-sm text-slate-500">Define a new role and assign page permissions</p>
        </div>
      </div>

      {/* Form */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Role name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="role-name" className="text-sm font-medium text-slate-700">
              Role Name <span className="text-red-500">*</span>
            </label>
            <input
              id="role-name"
              name="roleName"
              type="text"
              value={form.roleName}
              onChange={handleFieldChange}
              placeholder="e.g. Report Viewer"
              maxLength={50}
              className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="role-description" className="text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              id="role-description"
              name="roleDescription"
              value={form.roleDescription}
              onChange={handleFieldChange}
              placeholder="Optional description for this role"
              maxLength={255}
              rows={3}
              className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-800 resize-none focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Page permissions */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-700">
                Page Permissions <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                onClick={handleSelectAll}
                className="text-xs font-medium text-blue-600 hover:text-blue-800 transition"
              >
                {allSelected ? 'Deselect All' : 'Select All'}
              </button>
            </div>

            {pagesLoading ? (
              <LoadingSpinner size="sm" className="py-4 justify-start" />
            ) : pages.length === 0 ? (
              <p className="text-sm text-slate-400">No pages available.</p>
            ) : (
              <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 max-h-72 overflow-y-auto">
                {pages.map((page) => (
                  <label
                    key={page.pageId}
                    htmlFor={`page-${page.pageId}`}
                    className="flex cursor-pointer items-center gap-3 px-4 py-3 transition hover:bg-blue-50"
                  >
                    <input
                      id={`page-${page.pageId}`}
                      type="checkbox"
                      checked={selectedPageIds.has(page.pageId)}
                      onChange={() => handlePageToggle(page.pageId)}
                      className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <p className="text-sm font-medium text-slate-700">{page.pageName}</p>
                      <p className="text-xs text-slate-400">{page.pageUrl}</p>
                    </div>
                  </label>
                ))}
              </div>
            )}

            {selectedPageIds.size > 0 && (
              <p className="text-xs text-blue-600 font-medium">
                {selectedPageIds.size} page{selectedPageIds.size !== 1 ? 's' : ''} selected
              </p>
            )}
          </div>

          {/* Error */}
          <ErrorAlert message={error} />

          {/* Actions */}
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => navigate('/admin/roles')}
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              id="role-form-submit"
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {isSubmitting ? 'Creating...' : 'Create Role'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
