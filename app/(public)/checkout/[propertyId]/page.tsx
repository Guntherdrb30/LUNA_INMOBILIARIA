
import { CheckoutSummary } from '@/components/checkout/CheckoutSummary'

type Props = { params: { propertyId: string } }

export default function CheckoutPage({ params }: Props) {
  return (
    <div className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-lunar-500">Checkout</p>
        <h1 className="mt-3 text-3xl font-semibold">Finaliza tu reserva</h1>
      </div>
      <CheckoutSummary propertyId={params.propertyId} />
    </div>
  )
}
