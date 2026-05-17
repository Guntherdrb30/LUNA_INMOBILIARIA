
import { CampaignTable } from '@/components/marketing/CampaignTable'

export default function OwnerMarketingCampaignsPage() {
  return (
    <section className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Campañas</p>
        <h1 className="mt-3 text-3xl font-semibold">Campañas activas y propuestas</h1>
      </div>
      <CampaignTable />
    </section>
  )
}
