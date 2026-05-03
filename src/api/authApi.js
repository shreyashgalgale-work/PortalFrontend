import client from './client'

/**
 * POST /api/v1/users/login
 * @param {{ username: string, password: string }} credentials
 */
export const login = async (credentials) => {
  const res = await client.post('/users/login', credentials)
  return res.data
}
