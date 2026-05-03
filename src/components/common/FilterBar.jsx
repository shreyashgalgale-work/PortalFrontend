import React from 'react'
import { Search, RefreshCw } from 'lucide-react'
import { cn } from '@/utils/cn'

/**
 * Reusable filter bar.
 *
 * Props:
 * - filters: object of current filter values (controlled)
 * - onChange: (key, value) => void
 * - onSubmit: () => void
 * - onRefresh: () => void
 * - isLoading: boolean
 * - fields: Array<{
 *     key: string,
 *     label: string,
 *     type: 'date' | 'select' | 'text',
 *     options?: Array<{ value, label }>,   // for 'select'
 *     placeholder?: string,
 *   }>
 * - children: extra buttons (e.g. export buttons)
 */
export default function FilterBar({
  filters = {},
  onChange,
  onSubmit,
  onRefresh,
  isLoading = false,
  fields = [],
  children,
}) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSubmit?.()
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-end gap-3">
        {fields.map((field) => (
          <div key={field.key} className="flex flex-col gap-1 min-w-[160px]">
            <label className="text-xs font-medium text-slate-500">
              {field.label}
            </label>

            {field.type === 'select' ? (
              <select
                id={`filter-${field.key}`}
                value={filters[field.key] ?? ''}
                onChange={(e) => onChange?.(field.key, e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="">{field.placeholder ?? 'All'}</option>
                {field.options?.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={`filter-${field.key}`}
                type={field.type}
                value={filters[field.key] ?? ''}
                onChange={(e) => onChange?.(field.key, e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={field.placeholder}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            )}
          </div>
        ))}

        {/* Action buttons */}
        <div className="flex items-center gap-2 ml-auto">
          {children}

          <button
            id="filter-refresh-btn"
            onClick={onRefresh}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw className={cn('h-4 w-4', isLoading && 'animate-spin')} />
            Refresh
          </button>

          <button
            id="filter-submit-btn"
            onClick={onSubmit}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </div>
      </div>
    </div>
  )
}
