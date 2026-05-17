
import { ReactNode } from 'react'

export function AdminShell({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-surface">{children}</div>
}
