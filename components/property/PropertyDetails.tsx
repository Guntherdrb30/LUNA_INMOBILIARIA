
export function PropertyDetails({ slug }: { slug: string }) {
  return (
    <section className="rounded-[32px] border border-silver bg-white p-8 shadow-card">
      <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Propiedad</p>
      <h1 className="mt-3 text-4xl font-semibold">{slug.replace(/-/g, ' ')}</h1>
      <p className="mt-4 max-w-2xl text-muted">Detalle preliminar para la propiedad, pensado para venta y alquiler en una sola experiencia.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[28px] bg-surface p-6">Galería de imágenes premium</div>
        <div className="space-y-4 rounded-[28px] bg-surface p-6">
          <div className="rounded-3xl bg-white p-4 shadow-sm">Precio USD 120,000</div>
          <div className="rounded-3xl bg-white p-4 shadow-sm">Precio Bs calculado con markup</div>
        </div>
      </div>
    </section>
  )
}
