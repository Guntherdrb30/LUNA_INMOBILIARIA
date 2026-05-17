
import { RechargeTokensForm } from '@/components/marketing/RechargeTokensForm'

export default function OwnerMarketingRechargePage() {
  return (
    <section className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Recargar tokens</p>
        <h1 className="mt-3 text-3xl font-semibold">Aumenta tu presupuesto de publicidad</h1>
      </div>
      <RechargeTokensForm />
    </section>
  )
}
