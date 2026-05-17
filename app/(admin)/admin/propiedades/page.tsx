
import { PropertyReviewTable } from '@/components/admin/PropertyReviewTable'

export default function AdminPropertiesPage() {
  return (
    <section className="page-shell py-10">
      <h1 className="text-3xl font-semibold">Revisión de propiedades</h1>
      <PropertyReviewTable />
    </section>
  )
}
