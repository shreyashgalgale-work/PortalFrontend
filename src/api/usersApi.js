import client from './client'

/**
 * GET /api/v1/users/getall
 */
export const getAllUsers = async () => {
  const res = await client.get('/users/getall')
  return res.data
}

/**
 * POST /api/v1/users/register
 * @param {{ username, email, password, firstName, lastName, roleId, createdBy }} data
 */
export const registerUser = async (data) => {
  const res = await client.post('/users/register', data)
  return res.data
}

/**
 * PATCH /api/v1/users/{userId}/toggle-status
 * @param {number} userId
 */
export const toggleUserStatus = async (userId) => {
  const res = await client.patch(`/users/${userId}/toggle-status`)
  return res.data
}
