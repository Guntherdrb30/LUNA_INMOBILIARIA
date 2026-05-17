
import { PaymentReviewTable } from '@/components/admin/PaymentReviewTable'

export default function AdminPaymentsPage() {
  return (
    <section className="page-shell py-10">
      <h1 className="text-3xl font-semibold">Pagos y facturación</h1>
      <PaymentReviewTable />
    </section>
  )
}
