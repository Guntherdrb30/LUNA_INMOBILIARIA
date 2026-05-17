
import Link from 'next/link'

export function AdminSidebar() {
  return (
    <aside className="rounded-[32px] border border-silver bg-white p-6 shadow-card">
      <p className="text-sm uppercase tracking-[0.3em] text-muted">Administración</p>
      <nav className="mt-6 space-y-3 text-sm">
        <Link className="block rounded-2xl px-4 py-3 transition hover:bg-lunar-50" href="/admin/usuarios">Usuarios</Link>
        <Link className="block rounded-2xl px-4 py-3 transition hover:bg-lunar-50" href="/admin/propiedades">Propiedades</Link>
        <Link className="block rounded-2xl px-4 py-3 transition hover:bg-lunar-50" href="/admin/kyc">KYC</Link>
        <Link className="block rounded-2xl px-4 py-3 transition hover:bg-lunar-50" href="/admin/pagos">Pagos</Link>
        <Link className="block rounded-2xl px-4 py-3 transition hover:bg-lunar-50" href="/admin/pricing">Pricing</Link>
        <Link className="block rounded-2xl px-4 py-3 transition hover:bg-lunar-50" href="/admin/chats">Chats</Link>
        <Link className="block rounded-2xl px-4 py-3 transition hover:bg-lunar-50" href="/admin/reportes">Reportes</Link>
      </nav>
    </aside>
  )
}
