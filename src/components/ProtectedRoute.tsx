import React from 'react'
import { Navigate } from 'react-router-dom'
import { isAuthenticated, getRole, UserRole } from '@/lib/auth'

type ProtectedRouteProps = {
  children: React.ReactNode
  requireAdmin?: boolean
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requireAdmin }) => {
  const authed = isAuthenticated()
  if (!authed) {
    return <Navigate to="/login" replace />
  }
  if (requireAdmin) {
    const role: UserRole | null = getRole()
    if (role !== 'admin') {
      return <Navigate to="/dashboard" replace />
    }
  }
  return <>{children}</>
}

export default ProtectedRoute

