import React, { useState, useCallback } from 'react'
import { ClipboardList } from 'lucide-react'
import FilterBar from '@/components/common/FilterBar'
import DataTable from '@/components/common/DataTable'
import ErrorAlert from '@/components/common/ErrorAlert'
import { getAuditLogs } from '@/api/auditApi'
import { formatDate } from '@/utils/dateUtils'
import { cn } from '@/utils/cn'

const FILTER_FIELDS = [
  { key: 'startDate', label: 'From Date', type: 'date' },
  { key: 'endDate', label: 'To Date', type: 'date' },
]

const COLUMNS = [
  { key: 'auditId', header: 'ID' },
  { key: 'username', header: 'User' },
  { key: 'roleName', header: 'Role' },
  { key: 'controllerName', header: 'Controller' },
  { key: 'actionName', header: 'Action' },
  { key: 'method', header: 'Method' },
  {
    key: 'responseStatusCode',
    header: 'Status',
    render: (v) => {
      const isOk = v >= 200 && v < 300
      return (
        <span
          className={cn(
            'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
            isOk ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          )}
        >
          {v ?? '—'}
        </span>
      )
    },
  },
  {
    key: 'executionTimeMs',
    header: 'Time (ms)',
    render: (v) => (v != null ? `${v} ms` : '—'),
  },
  { key: 'ipAddress', header: 'IP Address' },
  {
    key: 'actionTimestamp',
    header: 'Timestamp',
    render: (v) => formatDate(v),
  },
]

const DEFAULT_FILTERS = { startDate: '', endDate: '' }

export default function AuditPage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [data, setData] = useState([])
  const [pagination, setPagination] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [hasSearched, setHasSearched] = useState(false)

  const fetchData = useCallback(async (currentFilters, page = 1) => {
    setIsLoading(true)
    setError('')
    try {
      const req = {
        startDate: currentFilters.startDate || undefined,
        endDate: currentFilters.endDate || undefined,
        pageNumber: page,
        pageSize: 15,
      }
      const res = await getAuditLogs(req)
      setData(res?.data?.auditLogs ?? [])
      setPagination(res?.data?.pagination ?? null)
      setHasSearched(true)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch audit logs')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }))
  const handleSubmit = () => fetchData(filters, 1)
  const handleRefresh = () => fetchData(filters, pagination?.pageNumber ?? 1)
  const handlePageChange = (page) => fetchData(filters, page)

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-700 text-white">
          <ClipboardList className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">Audit Logs</h1>
          <p className="text-sm text-slate-500">View system activity and API access logs</p>
        </div>
      </div>

      {/* Filters */}
      <FilterBar
        filters={filters}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onRefresh={handleRefresh}
        isLoading={isLoading}
        fields={FILTER_FIELDS}
      />

      {/* Error */}
      <ErrorAlert message={error} />

      {/* Table */}
      {hasSearched && (
        <DataTable
          columns={COLUMNS}
          data={data}
          pagination={pagination}
          onPageChange={handlePageChange}
          isLoading={isLoading}
          emptyMessage="No audit logs found for the selected criteria."
        />
      )}

      {!hasSearched && !isLoading && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-slate-400">
          <ClipboardList className="mb-3 h-10 w-10" />
          <p className="text-sm">Apply filters and click Search to load audit logs.</p>
        </div>
      )}
    </div>
  )
}
