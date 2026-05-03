import client from './client'

/**
 * POST /api/v1/transaction-reports/all
 * @param {{ startDate?, endDate?, transactionType?, transactionStatus?, pageNumber, pageSize }} req
 */
export const getTransactions = async (req) => {
  const res = await client.post('/transaction-reports/all', req)
  return res.data
}

/**
 * POST /api/v1/transaction-reports/tlf-reports
 * @param {{ startDate, endDate, pageNumber, pageSize }} req
 */
export const getTLFReports = async (req) => {
  const res = await client.post('/transaction-reports/tlf-reports', req)
  return res.data
}

/**
 * POST /api/v1/transaction-reports/tlf-reports/export-csv
 * Returns a Blob for download.
 */
export const exportTLFCsv = async (req) => {
  const res = await client.post('/transaction-reports/tlf-reports/export-csv', req, {
    responseType: 'blob',
  })
  return res
}

/**
 * POST /api/v1/transaction-reports/tlf-reports/export-txt
 * Returns a Blob for download.
 */
export const exportTLFTxt = async (req) => {
  const res = await client.post('/transaction-reports/tlf-reports/export-txt', req, {
    responseType: 'blob',
  })
  return res
}
