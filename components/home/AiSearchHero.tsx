
import Link from 'next/link'

export function AiSearchHero() {
  return (
    <section className="rounded-[32px] border border-silver bg-white p-10 shadow-card">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Hola, soy LUNA.</p>
          <h1 className="text-5xl font-semibold leading-tight">Tu asistente inmobiliario inteligente para Venezuela.</h1>
          <p className="max-w-2xl text-lg text-muted">Encuentra ventas, alquileres residenciales, comerciales y estancias temporales en un solo lugar.</p>
          <div className="space-y-3">
            <input type="search" placeholder="¿Qué propiedad estás buscando?" className="w-full rounded-3xl border border-silver bg-surface px-5 py-4 text-base outline-none transition focus:border-lunar-500" />
          </div>
          <div className="flex flex-wrap gap-3">
            {['Alquilar', 'Comprar', 'Airbnb', 'Caracas', 'Lechería', 'Margarita', 'Valencia', 'Galpones'].map((chip) => (
              <Link key={chip} href="/buscar" className="rounded-full border border-silver px-4 py-2 text-sm text-text transition hover:bg-lunar-50">{chip}</Link>
            ))}
          </div>
        </div>
        <div className="rounded-[32px] bg-lunar-50 p-8">
          <p className="text-lg font-semibold">Búsqueda AI</p>
          <p className="mt-3 text-muted">Usa filtros rápidos basados en ciudad, tipo de operación y precio dual USD/Bs.</p>
          <div className="mt-8 grid gap-4">
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <p className="text-sm text-muted">Avanzado</p>
              <p className="mt-2 font-semibold">Data de mercado local y conversión USD/Bs</p>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <p className="text-sm text-muted">Seguridad</p>
              <p className="mt-2 font-semibold">Chat interno para alquileres y controles KYC</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
