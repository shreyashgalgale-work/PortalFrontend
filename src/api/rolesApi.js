import client from './client'

/**
 * GET /api/v1/roles/all
 * @param {{ excludeAdmin?: boolean, includeInactive?: boolean }} params
 */
export const getAllRoles = async ({ excludeAdmin = false, includeInactive = false } = {}) => {
  const res = await client.get('/roles/all', { params: { excludeAdmin, includeInactive } })
  return res.data
}

/**
 * GET /api/v1/roles/non-admin
 */
export const getNonAdminRoles = async ({ includeInactive = false } = {}) => {
  const res = await client.get('/roles/non-admin', { params: { includeInactive } })
  return res.data
}

/**
 * POST /api/v1/roles/create
 * @param {{ roleName: string, roleDescription?: string, pageIds: number[], createdBy?: string }} data
 */
export const createRole = async (data) => {
  const res = await client.post('/roles/create', data)
  return res.data
}
