
import Link from 'next/link'

export function OwnerCtaSection() {
  return (
    <section className="rounded-[32px] border border-silver bg-lunar-50 p-10 shadow-card">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Dueños</p>
          <h3 className="mt-2 text-2xl font-semibold">Publica y monetiza tu propiedad con LUNA</h3>
        </div>
        <Link href="/dashboard/propietario" className="inline-flex rounded-full bg-lunar-500 px-6 py-3 text-white transition hover:bg-lunar-600">
          Comenzar ahora
        </Link>
      </div>
    </section>
  )
}
