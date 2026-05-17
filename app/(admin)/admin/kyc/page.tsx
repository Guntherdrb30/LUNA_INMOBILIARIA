
import { KycReviewTable } from '@/components/admin/KycReviewTable'

export default function AdminKycPage() {
  return (
    <section className="page-shell py-10">
      <h1 className="text-3xl font-semibold">Revisión KYC</h1>
      <KycReviewTable />
    </section>
  )
}
