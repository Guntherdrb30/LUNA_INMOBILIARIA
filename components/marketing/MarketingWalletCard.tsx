
interface MarketingWalletCardProps {
  balanceUsd: string
  depositedUsd: string
  spentUsd: string
}

export function MarketingWalletCard({ balanceUsd, depositedUsd, spentUsd }: MarketingWalletCardProps) {
  return (
    <div className="rounded-[32px] border border-silver bg-white p-8 shadow-card">
      <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Saldo de marketing</p>
      <h2 className="mt-3 text-3xl font-semibold">${balanceUsd}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-surface p-4">
          <p className="text-sm text-muted">Recargado</p>
          <p className="mt-2 text-lg font-semibold">${depositedUsd}</p>
        </div>
        <div className="rounded-3xl bg-surface p-4">
          <p className="text-sm text-muted">Gastado</p>
          <p className="mt-2 text-lg font-semibold">${spentUsd}</p>
        </div>
      </div>
    </div>
  )
}
