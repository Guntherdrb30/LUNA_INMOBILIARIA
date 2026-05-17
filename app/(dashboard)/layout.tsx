
import { ReactNode } from 'react'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface text-text">
      <div className="page-shell grid gap-8 lg:grid-cols-[280px_1fr]">
        <DashboardSidebar />
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  )
}
