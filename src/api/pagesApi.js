import client from './client'

/**
 * GET /api/v1/pages/all
 * @param {{ includeInactive?: boolean }} params
 */
export const getAllPages = async ({ includeInactive = false } = {}) => {
  const res = await client.get('/pages/all', { params: { includeInactive } })
  return res.data
}

/**
 * GET /api/v1/pages/permitted
 * Returns permitted pages for the currently authenticated user based on their role.
 */
export const getPermittedPages = async () => {
  const res = await client.get('/pages/permitted')
  return res.data
}
