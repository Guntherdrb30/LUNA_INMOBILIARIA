
interface PriceDualDisplayProps {
  usd?: string
  ves?: string
}

export function PriceDualDisplay({ usd = '$120,000', ves = 'Bs 4,800,000' }: PriceDualDisplayProps) {
  return (
    <div className="rounded-[28px] border border-silver bg-surface p-5">
      <p className="text-sm text-muted">Precio dual</p>
      <div className="mt-3 flex flex-col gap-1 text-lg font-semibold">
        <span>{usd}</span>
        <span className="text-muted">{ves}</span>
      </div>
    </div>
  )
}
