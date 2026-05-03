import React, { useState, useCallback } from 'react'
import { FileText } from 'lucide-react'
import FilterBar from '@/components/common/FilterBar'
import DataTable from '@/components/common/DataTable'
import ErrorAlert from '@/components/common/ErrorAlert'
import { getTransactions } from '@/api/transactionsApi'
import { formatDate, formatAmount } from '@/utils/dateUtils'

const FILTER_FIELDS = [
  { key: 'startDate', label: 'From Date', type: 'date' },
  { key: 'endDate', label: 'To Date', type: 'date' },
  {
    key: 'transactionType',
    label: 'Transaction Type',
    type: 'select',
    placeholder: 'All Types',
    options: [
      { value: 'DEBIT', label: 'Debit' },
      { value: 'CREDIT', label: 'Credit' },
      { value: 'REVERSAL', label: 'Reversal' },
    ],
  },
  {
    key: 'transactionStatus',
    label: 'Status',
    type: 'select',
    placeholder: 'All Statuses',
    options: [
      { value: 'Success', label: 'Success' },
      { value: 'Failed', label: 'Failed' },
    ],
  },
]

const COLUMNS = [
  { key: 'createdOn', header: 'Date', render: (v) => formatDate(v) },
  { key: 'transactionId', header: 'Transaction ID' },
  { key: 'customerRefNumber', header: 'Customer Ref' },
  { key: 'mobileNumber', header: 'Mobile' },
  { key: 'payerName', header: 'Payer Name' },
  { key: 'payerAccNumber', header: 'Payer Acc' },
  { key: 'payeeName', header: 'Payee Name' },
  { key: 'payeeAccNumber', header: 'Payee Acc' },
  { key: 'amount', header: 'Amount', render: (v) => formatAmount(v) },
  { key: 'requestType', header: 'Type' },
  {
    key: 'responseMessage',
    header: 'Status',
    render: (v) => {
      const isSuccess = v?.toLowerCase().includes('success')
      return (
        <span
          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isSuccess
              ? 'bg-green-50 text-green-700'
              : 'bg-red-50 text-red-700'
          }`}
        >
          {v || '—'}
        </span>
      )
    },
  },
  { key: 'responseCode', header: 'Resp. Code' },
  { key: 'reversalStatus', header: 'Reversal' },
]

const DEFAULT_FILTERS = {
  startDate: '',
  endDate: '',
  transactionType: '',
  transactionStatus: '',
}

export default function TransactionsPage() {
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
        transactionType: currentFilters.transactionType || undefined,
        transactionStatus: currentFilters.transactionStatus || undefined,
        pageNumber: page,
        pageSize: 10,
      }
      const res = await getTransactions(req)
      setData(res?.data?.transactions ?? [])
      setPagination(res?.data?.pagination ?? null)
      setHasSearched(true)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch transactions')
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
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">Transactions</h1>
          <p className="text-sm text-slate-500">Browse and filter transaction records</p>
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
          emptyMessage="No transactions found for the selected filters."
        />
      )}

      {!hasSearched && !isLoading && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-slate-400">
          <FileText className="mb-3 h-10 w-10" />
          <p className="text-sm">Apply filters and click Search to load transactions.</p>
        </div>
      )}
    </div>
  )
}
