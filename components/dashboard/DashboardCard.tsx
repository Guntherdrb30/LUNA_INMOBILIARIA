
interface DashboardCardProps {
  title: string
  description: string
}

export function DashboardCard({ title, description }: DashboardCardProps) {
  return (
    <div className="rounded-[28px] border border-silver bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-muted">{description}</p>
    </div>
  )
}
