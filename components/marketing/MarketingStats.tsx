
export function MarketingStats() {
  return (
    <div className="rounded-[32px] border border-silver bg-white p-8 shadow-card">
      <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Métricas</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {['Impresiones', 'Clics', 'Leads', 'CTR', 'CPC'].map((stat) => (
          <div key={stat} className="rounded-3xl bg-surface p-4">
            <p className="text-sm text-muted">{stat}</p>
            <p className="mt-2 text-xl font-semibold">--</p>
          </div>
        ))}
      </div>
    </div>
  )
}
