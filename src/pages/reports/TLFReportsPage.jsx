import React, { useState, useCallback } from 'react'
import { ClipboardList, Download } from 'lucide-react'
import FilterBar from '@/components/common/FilterBar'
import DataTable from '@/components/common/DataTable'
import ErrorAlert from '@/components/common/ErrorAlert'
import { getTLFReports, exportTLFCsv, exportTLFTxt } from '@/api/transactionsApi'
import { formatDate, formatAmount } from '@/utils/dateUtils'
import toast from 'react-hot-toast'

const FILTER_FIELDS = [
  { key: 'startDate', label: 'From Date', type: 'date' },
  { key: 'endDate', label: 'To Date', type: 'date' },
]

const COLUMNS = [
  { key: 'timestamp', header: 'Timestamp', render: (v) => formatDate(v) },
  { key: 'transactionId', header: 'Transaction ID' },
  { key: 'requestType', header: 'Type' },
  { key: 'responseCode', header: 'Response Code' },
  { key: 'payerAccountNumber', header: 'Payer Account' },
  { key: 'payeeAccountNumber', header: 'Payee Account' },
  { key: 'amount', header: 'Amount', render: (v) => formatAmount(v) },
  { key: 'payerVpa', header: 'Payer VPA' },
  { key: 'payeeVpa', header: 'Payee VPA' },
  { key: 'customerReferenceNumber', header: 'Customer Ref' },
  { key: 'originalTransactionId', header: 'Original Txn ID' },
  { key: 'transactionSubType', header: 'Sub Type' },
]

const DEFAULT_FILTERS = { startDate: '', endDate: '' }

/** Trigger browser download from a Blob response */
function downloadBlob(res, defaultFilename) {
  const contentDisposition = res.headers?.['content-disposition'] ?? ''
  const filenameMatch = contentDisposition.match(/filename[^;=\n]*=(['"]?)([^'";\n]*)\1/)
  const filename = filenameMatch?.[2] || defaultFilename

  const url = URL.createObjectURL(new Blob([res.data]))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export default function TLFReportsPage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [data, setData] = useState([])
  const [pagination, setPagination] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [error, setError] = useState('')
  const [hasSearched, setHasSearched] = useState(false)

  const buildRequest = (currentFilters, page = 1) => ({
    startDate: currentFilters.startDate || undefined,
    endDate: currentFilters.endDate || undefined,
    pageNumber: page,
    pageSize: 10,
  })

  const fetchData = useCallback(async (currentFilters, page = 1) => {
    if (!currentFilters.startDate || !currentFilters.endDate) {
      setError('Please select both From Date and To Date.')
      return
    }
    setIsLoading(true)
    setError('')
    try {
      const res = await getTLFReports(buildRequest(currentFilters, page))
      setData(res?.data?.transactions ?? [])
      setPagination(res?.data?.pagination ?? null)
      setHasSearched(true)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch TLF reports')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleExport = async (type) => {
    if (!filters.startDate || !filters.endDate) {
      toast.error('Please select date range before exporting.')
      return
    }
    setIsExporting(true)
    const toastId = toast.loading(`Exporting ${type.toUpperCase()}...`)
    try {
      const req = { startDate: filters.startDate, endDate: filters.endDate }
      const res = type === 'csv' ? await exportTLFCsv(req) : await exportTLFTxt(req)
      downloadBlob(res, `tlf-report.${type}`)
      toast.success('Export complete!', { id: toastId })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Export failed', { id: toastId })
    } finally {
      setIsExporting(false)
    }
  }

  const handleChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }))
  const handleSubmit = () => fetchData(filters, 1)
  const handleRefresh = () => fetchData(filters, pagination?.pageNumber ?? 1)
  const handlePageChange = (page) => fetchData(filters, page)

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <ClipboardList className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">TLF Reports</h1>
          <p className="text-sm text-slate-500">View and export TLF transaction data</p>
        </div>
      </div>

      {/* Filters with export buttons */}
      <FilterBar
        filters={filters}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onRefresh={handleRefresh}
        isLoading={isLoading}
        fields={FILTER_FIELDS}
      >
        <button
          id="export-csv-btn"
          onClick={() => handleExport('csv')}
          disabled={isExporting || isLoading}
          className="flex items-center gap-2 rounded-lg border border-green-300 bg-green-50 px-4 py-2 text-sm font-medium text-green-700 transition hover:bg-green-100 disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
        <button
          id="export-txt-btn"
          onClick={() => handleExport('txt')}
          disabled={isExporting || isLoading}
          className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700 transition hover:bg-amber-100 disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          Export TXT
        </button>
      </FilterBar>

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
          emptyMessage="No TLF records found for the selected date range."
        />
      )}

      {!hasSearched && !isLoading && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-slate-400">
          <ClipboardList className="mb-3 h-10 w-10" />
          <p className="text-sm">Select a date range and click Search to load TLF records.</p>
        </div>
      )}
    </div>
  )
}
