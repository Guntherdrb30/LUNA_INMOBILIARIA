
import { MarketingStats } from '@/components/marketing/MarketingStats'
import { MarketingWalletCard } from '@/components/marketing/MarketingWalletCard'

export default function OwnerMarketingPage() {
  return (
    <section className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Marketing y publicidad</p>
        <h1 className="mt-3 text-3xl font-semibold">Impulsa tus alquileres con LUNA</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <MarketingWalletCard balanceUsd="70" depositedUsd="100" spentUsd="30" />
        <MarketingStats />
      </div>
    </section>
  )
}
