import client from './client'

/**
 * POST /api/v1/audit/logs
 * @param {{ startDate?, endDate?, userId?, username?, controllerName?, actionName?, method?, responseStatusCode?, pageNumber, pageSize }} req
 */
export const getAuditLogs = async (req) => {
  const res = await client.post('/audit/logs', req)
  return res.data
}
