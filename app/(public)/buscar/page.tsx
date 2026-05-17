
import { PropertyFilters } from '@/components/property/PropertyFilters'
import { PropertyGrid } from '@/components/property/PropertyGrid'

export default function SearchPage() {
  return (
    <div className="page-shell py-10">
      <div className="mb-8 flex flex-col gap-6">
        <h1 className="text-3xl font-semibold">Buscar propiedades en Venezuela</h1>
        <p className="max-w-2xl text-muted">Filtra por tipo, ciudad, operación y presupuesto para encontrar tu próxima propiedad con LUNA.</p>
      </div>
      <PropertyFilters />
      <PropertyGrid />
    </div>
  )
}
