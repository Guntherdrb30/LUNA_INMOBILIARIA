
interface StatCardProps {
  label: string
  value: string
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-[28px] border border-silver bg-white p-6 shadow-sm">
      <p className="text-sm uppercase tracking-[0.3em] text-muted">{label}</p>
      <p className="mt-4 text-3xl font-semibold">{value}</p>
    </div>
  )
}
