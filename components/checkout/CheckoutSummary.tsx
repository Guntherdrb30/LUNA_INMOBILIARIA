
export function CheckoutSummary({ propertyId }: { propertyId: string }) {
  return (
    <div className="rounded-[32px] border border-silver bg-white p-8 shadow-card">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Resumen</p>
        <h2 className="text-2xl font-semibold">Propiedad #{propertyId}</h2>
        <p className="text-muted">Precio final incluido comisión de plataforma y conversiones automáticas.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-surface p-4">Precio base</div>
          <div className="rounded-3xl bg-surface p-4">Comisión 15%</div>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-lg font-semibold">Total a pagar</span>
          <button className="rounded-full bg-lunar-500 px-6 py-3 text-white">Confirmar pago</button>
        </div>
      </div>
    </div>
  )
}
