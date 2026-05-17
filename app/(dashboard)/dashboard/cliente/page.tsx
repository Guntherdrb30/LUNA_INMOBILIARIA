
import { DashboardCard } from '@/components/dashboard/DashboardCard'

export default function ClientDashboardPage() {
  return (
    <section className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Panel cliente</p>
        <h1 className="mt-3 text-3xl font-semibold">Bienvenido a tu espacio LUNA</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <DashboardCard title="Mis solicitudes" description="Administra reservas y cotizaciones." />
        <DashboardCard title="Conversaciones" description="Accede al chat seguro de alquileres." />
        <DashboardCard title="Favoritos" description="Guarda tus propiedades favoritas." />
      </div>
    </section>
  )
}
