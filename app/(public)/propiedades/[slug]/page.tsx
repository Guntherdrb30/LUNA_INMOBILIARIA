
import { PropertyDetails } from '@/components/property/PropertyDetails'
import { SafeChatButton } from '@/components/property/SafeChatButton'
import { WhatsAppContactButton } from '@/components/property/WhatsAppContactButton'

type Props = { params: { slug: string } }

export default function PropertyPage({ params }: Props) {
  return (
    <div className="page-shell py-10">
      <PropertyDetails slug={params.slug} />
      <div className="mt-8 flex flex-col gap-4 lg:flex-row">
        <SafeChatButton />
        <WhatsAppContactButton />
      </div>
    </div>
  )
}
