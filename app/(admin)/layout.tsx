
import { ReactNode } from 'react'
import { AdminSidebar } from '@/components/layout/AdminSidebar'

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface text-text">
      <div className="page-shell grid gap-8 lg:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  )
}
