
import { DashboardCard } from '@/components/dashboard/DashboardCard'

export default function AgentDashboardPage() {
  return (
    <section className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Panel agente</p>
        <h1 className="mt-3 text-3xl font-semibold">Tus oportunidades comerciales</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <DashboardCard title="Clientes" description="Gestiona contactos validados." />
        <DashboardCard title="Propiedades" description="Revisa listings asignados." />
        <DashboardCard title="Resultados" description="Analiza conversiones y rentabilidad." />
      </div>
    </section>
  )
}
