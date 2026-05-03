import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { getValidToken } from '@/utils/tokenUtils'

/**
 * AuthGuard — protects routes based on:
 * 1. Token validity
 * 2. Permission check against permittedPages (by pageUrl)
 *
 * Props:
 * - reverse: if true, redirect authenticated users away (e.g. login page)
 * - requiredPageUrl: if set, check permittedPages for this URL
 */
export default function AuthGuard({ reverse = false, requiredPageUrl }) {
  const { user, permittedPages, isLoading } = useAuth()
  const location = useLocation()
  const token = getValidToken()

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    )
  }

  // Reverse guard: redirect authenticated users away from login
  if (reverse) {
    if (token && user) {
      return <Navigate to="/dashboard" replace />
    }
    return <Outlet />
  }

  // No token → redirect to login
  if (!token || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Permission check if a specific page URL is required
  if (requiredPageUrl) {
    const hasAccess = permittedPages.some((p) => p.pageUrl === requiredPageUrl)
    if (!hasAccess) {
      return <Navigate to="/dashboard" replace />
    }
  }

  return <Outlet />
}
