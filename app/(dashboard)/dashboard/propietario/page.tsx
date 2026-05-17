
import { OwnerRevenueCard } from '@/components/dashboard/OwnerRevenueCard'

export default function OwnerDashboardPage() {
  return (
    <section className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Panel propietario</p>
        <h1 className="mt-3 text-3xl font-semibold">Control total de tus propiedades</h1>
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        <OwnerRevenueCard title="Total cobrado" amount="$8,460" />
        <OwnerRevenueCard title="Comisión plataforma" amount="$1,270" />
        <OwnerRevenueCard title="Neto a recibir" amount="$7,190" />
      </div>
    </section>
  )
}
