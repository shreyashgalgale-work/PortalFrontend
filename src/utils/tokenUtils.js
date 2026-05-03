import { jwtDecode } from 'jwt-decode'

/**
 * Decode a JWT token and return its payload.
 * Returns null if the token is invalid.
 */
export const decodeToken = (token) => {
  if (!token) return null
  try {
    return jwtDecode(token)
  } catch {
    return null
  }
}

/**
 * Check whether a JWT token is expired.
 * Returns true if expired or invalid.
 */
export const isTokenExpired = (token) => {
  const payload = decodeToken(token)
  if (!payload || !payload.exp) return true
  return Date.now() >= payload.exp * 1000
}

/**
 * Get the stored token from localStorage, or null if missing / expired.
 */
export const getValidToken = () => {
  const token = localStorage.getItem('token')
  if (!token || isTokenExpired(token)) return null
  return token
}
