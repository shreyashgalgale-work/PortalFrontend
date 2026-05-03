import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AuthGuard from './AuthGuard'
import AppLayout from '@/components/layout/AppLayout'

// Pages
import LoginPage from '@/pages/LoginPage'
import Dashboard from '@/pages/Dashboard'
import TransactionsPage from '@/pages/reports/TransactionsPage'
import TLFReportsPage from '@/pages/reports/TLFReportsPage'
import UserManagementPage from '@/pages/admin/UserManagementPage'
import UserFormPage from '@/pages/admin/UserFormPage'
import RoleManagementPage from '@/pages/admin/RoleManagementPage'
import RoleFormPage from '@/pages/admin/RoleFormPage'
import AuditPage from '@/pages/admin/AuditPage'
import ProfilePage from '@/pages/ProfilePage'
import NotFoundPage from '@/pages/NotFoundPage'

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes — redirect to dashboard if already authenticated */}
      <Route element={<AuthGuard reverse />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Protected routes — require valid token */}
      <Route element={<AuthGuard />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* Reports */}
          <Route
            path="/reports/transactions"
            element={<TransactionsPage />}
          />
          <Route
            path="/reports/tlf-reports"
            element={<TLFReportsPage />}
          />

          {/* Admin */}
          <Route path="/admin/users" element={<UserManagementPage />} />
          <Route path="/admin/users/create" element={<UserFormPage mode="create" />} />
          <Route path="/admin/users/edit/:userId" element={<UserFormPage mode="edit" />} />
          <Route path="/admin/roles" element={<RoleManagementPage />} />
          <Route path="/admin/roles/create" element={<RoleFormPage />} />
          <Route path="/admin/audit" element={<AuditPage />} />
        </Route>
      </Route>

      {/* Redirects */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
