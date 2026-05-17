
import { AdminMetricCard } from '@/components/admin/AdminMetricCard'

export default function AdminHomePage() {
  return (
    <section className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Panel admin</p>
        <h1 className="mt-3 text-3xl font-semibold">Centro de administración raíz</h1>
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        <AdminMetricCard title="Usuarios" value="3,220" />
        <AdminMetricCard title="Propiedades" value="1,145" />
        <AdminMetricCard title="KYC pendientes" value="27" />
      </div>
    </section>
  )
}
