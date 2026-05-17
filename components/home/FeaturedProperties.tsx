
import { PropertyCard } from '@/components/property/PropertyCard'

export function FeaturedProperties() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Propiedades destacadas</p>
          <h2 className="text-3xl font-semibold">Opciones premium para Venezuela</h2>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <PropertyCard />
        <PropertyCard />
        <PropertyCard />
      </div>
    </section>
  )
}
