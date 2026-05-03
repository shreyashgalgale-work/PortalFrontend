import { format, parseISO, isValid } from 'date-fns'

/**
 * Format a date string or Date object to a readable format.
 * @param {string | Date} date
 * @param {string} fmt — date-fns format string
 */
export const formatDate = (date, fmt = 'dd MMM yyyy, HH:mm') => {
  if (!date) return '—'
  try {
    const d = typeof date === 'string' ? parseISO(date) : date
    return isValid(d) ? format(d, fmt) : '—'
  } catch {
    return '—'
  }
}

/**
 * Format a date to ISO 8601 string suitable for API requests (date-only).
 * @param {Date} date
 */
export const toApiDate = (date) => {
  if (!date) return undefined
  try {
    return format(date, "yyyy-MM-dd'T'HH:mm:ss")
  } catch {
    return undefined
  }
}

/**
 * Format a number as currency string.
 */
export const formatAmount = (amount) => {
  if (amount === null || amount === undefined) return '—'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount)
}
