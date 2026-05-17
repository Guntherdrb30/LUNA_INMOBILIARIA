
'use client'
import { ReactNode } from 'react'

interface UserRoleGuardProps {
  role: string
  children: ReactNode
}

export function UserRoleGuard({ role, children }: UserRoleGuardProps) {
  return <>{children}</>
}
