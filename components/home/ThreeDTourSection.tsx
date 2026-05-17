
export function ThreeDTourSection() {
  return (
    <section className="rounded-[32px] border border-silver bg-white p-10 shadow-card">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Recorridos 3D</p>
          <h3 className="mt-2 text-2xl font-semibold">Preparado para el módulo 3D en el futuro</h3>
          <p className="mt-3 text-muted">Estructura lista para videos, jobs y estados de procesamiento sin implementación de pipelines real.</p>
        </div>
        <div className="rounded-3xl bg-surface p-6 text-center">
          <p className="text-lg font-semibold">PENDING · PROCESSING · COMPLETED · FAILED</p>
        </div>
      </div>
    </section>
  )
}
