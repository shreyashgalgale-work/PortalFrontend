import React, { createContext, useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login as loginApi } from '@/api/authApi'
import { getPermittedPages } from '@/api/pagesApi'
import { getValidToken, isTokenExpired } from '@/utils/tokenUtils'
import toast from 'react-hot-toast'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [permittedPages, setPermittedPages] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  // Restore session from localStorage, then refresh permitted pages from API
  useEffect(() => {
    const restoreSession = async () => {
      const token = getValidToken()
      const storedUser = localStorage.getItem('user')

      if (!token || !storedUser) {
        setIsLoading(false)
        return
      }

      try {
        setUser(JSON.parse(storedUser))

        // Refresh permitted pages from backend to ensure they're up to date
        const res = await getPermittedPages()
        const pages = res?.data ?? []
        setPermittedPages(pages)
        localStorage.setItem('permittedPages', JSON.stringify(pages))
      } catch {
        // If refresh fails, fall back to cached pages
        const cached = localStorage.getItem('permittedPages')
        if (cached) {
          try {
            setPermittedPages(JSON.parse(cached))
          } catch {
            setPermittedPages([])
          }
        }
      } finally {
        setIsLoading(false)
      }
    }

    restoreSession()
  }, [])

  const login = useCallback(
    async (username, password) => {
      const toastId = toast.loading('Logging in...')
      try {
        const res = await loginApi({ username, password })
        const data = res?.data

        if (!data?.token) {
          throw new Error(res?.message || 'Login failed')
        }

        // Persist to localStorage
        localStorage.setItem('token', data.token)
        const userInfo = {
          userId: data.userId,
          username: data.username,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          role: data.role,
          roleId: data.roleId,
          isActive: data.isActive,
        }
        localStorage.setItem('user', JSON.stringify(userInfo))
        localStorage.setItem('permittedPages', JSON.stringify(data.permittedPages ?? []))

        setUser(userInfo)
        setPermittedPages(data.permittedPages ?? [])

        toast.success('Login successful!', { id: toastId })
        navigate('/dashboard', { replace: true })
      } catch (err) {
        const message =
          err.response?.data?.message || err.message || 'Login failed'
        toast.error(message, { id: toastId })
        throw err
      }
    },
    [navigate]
  )

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('permittedPages')
    setUser(null)
    setPermittedPages([])
    toast.success('Logged out successfully')
    navigate('/login', { replace: true })
  }, [navigate])

  /**
   * Check if the current user has permission to access a given page URL.
   * @param {string} pageUrl
   */
  const hasPermission = useCallback(
    (pageUrl) => {
      if (!pageUrl) return false
      return permittedPages.some((p) => p.pageUrl === pageUrl)
    },
    [permittedPages]
  )

  const value = {
    user,
    permittedPages,
    isLoading,
    login,
    logout,
    hasPermission,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// useAuth hook is in @/hooks/useAuth.js (separated for Fast Refresh compatibility)
