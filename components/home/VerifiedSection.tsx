
export function VerifiedSection() {
  return (
    <section className="rounded-[32px] border border-silver bg-white p-10 shadow-card">
      <div className="grid gap-6 lg:grid-cols-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Verificación</p>
          <h3 className="mt-2 text-2xl font-semibold">Propiedades verificadas y agentes confiables</h3>
        </div>
        <div className="space-y-2 text-muted">
          <p>Control KYC para propietarios</p>
          <p>Chat interno seguro para alquileres</p>
          <p>Botón WhatsApp solo para ventas</p>
        </div>
      </div>
    </section>
  )
}
