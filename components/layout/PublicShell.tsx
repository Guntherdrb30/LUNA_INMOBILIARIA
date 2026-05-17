
import { ReactNode } from 'react'

export function PublicShell({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-surface">{children}</div>
}
