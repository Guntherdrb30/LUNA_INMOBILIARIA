
interface KycStatusCardProps {
  status: string
}

export function KycStatusCard({ status }: KycStatusCardProps) {
  return (
    <div className="rounded-[28px] border border-silver bg-white p-6 shadow-sm">
      <p className="text-sm uppercase tracking-[0.3em] text-muted">Estado KYC</p>
      <p className="mt-4 text-2xl font-semibold">{status}</p>
    </div>
  )
}
