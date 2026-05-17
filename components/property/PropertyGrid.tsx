
import { PropertyCard } from '@/components/property/PropertyCard'

export function PropertyGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <PropertyCard />
      <PropertyCard />
      <PropertyCard />
    </div>
  )
}
