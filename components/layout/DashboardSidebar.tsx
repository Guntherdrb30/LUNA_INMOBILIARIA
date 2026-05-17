
import Link from 'next/link'

export function DashboardSidebar() {
  return (
    <aside className="rounded-[32px] border border-silver bg-white p-6 shadow-card">
      <p className="text-sm uppercase tracking-[0.3em] text-muted">Dashboard</p>
      <nav className="mt-6 space-y-3 text-sm">
        <Link className="block rounded-2xl px-4 py-3 transition hover:bg-lunar-50" href="/dashboard/cliente">Cliente</Link>
        <Link className="block rounded-2xl px-4 py-3 transition hover:bg-lunar-50" href="/dashboard/propietario">Propietario</Link>
        <Link className="block rounded-2xl px-4 py-3 transition hover:bg-lunar-50" href="/dashboard/agente">Agente</Link>
        <Link className="block rounded-2xl px-4 py-3 transition hover:bg-lunar-50" href="/dashboard/propietario/marketing">Marketing</Link>
      </nav>
    </aside>
  )
}
