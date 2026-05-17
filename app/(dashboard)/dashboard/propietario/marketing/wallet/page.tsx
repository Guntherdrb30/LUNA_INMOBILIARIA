
import { MarketingWalletCard } from '@/components/marketing/MarketingWalletCard'

export default function OwnerMarketingWalletPage() {
  return (
    <section className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Billetera</p>
        <h1 className="mt-3 text-3xl font-semibold">Saldo de tokens y recargas</h1>
      </div>
      <MarketingWalletCard balanceUsd="70" depositedUsd="100" spentUsd="30" />
    </section>
  )
}
