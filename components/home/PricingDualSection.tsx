
export function PricingDualSection() {
  return (
    <section className="rounded-[32px] border border-silver bg-white p-10 shadow-card">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Precios duales</p>
          <h3 className="mt-2 text-2xl font-semibold">USD y Bs calculados por tasa BCV</h3>
        </div>
        <div className="space-y-3 text-muted">
          <p>priceBs = priceUsd * exchangeRate * (1 + markupPercentage)</p>
          <p>Base sólida para conversión dinámica sin lógica pesada en UI.</p>
        </div>
      </div>
    </section>
  )
}
