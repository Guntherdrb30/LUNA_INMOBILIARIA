
interface OwnerRevenueCardProps {
  title: string
  amount: string
}

export function OwnerRevenueCard({ title, amount }: OwnerRevenueCardProps) {
  return (
    <div className="rounded-[28px] border border-silver bg-white p-6 shadow-sm">
      <p className="text-sm uppercase tracking-[0.3em] text-muted">{title}</p>
      <p className="mt-4 text-3xl font-semibold">{amount}</p>
    </div>
  )
}
