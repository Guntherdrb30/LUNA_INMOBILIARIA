
import Link from 'next/link'

export function PropertyCard() {
  return (
    <article className="surface-card overflow-hidden">
      <div className="h-56 bg-surface" />
      <div className="space-y-3 p-5">
        <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Casa · Venta</p>
        <h3 className="text-xl font-semibold">Apartamento premium en Caracas</h3>
        <p className="text-sm text-muted">USD 120,000 · Bs con conversión inteligente</p>
        <Link href="/propiedades/apartamento-caracas" className="text-sm font-semibold text-lunar-600">Ver detalles</Link>
      </div>
    </article>
  )
}
