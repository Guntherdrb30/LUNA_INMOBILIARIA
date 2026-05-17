
export function DashboardHeader() {
  return (
    <div className="flex flex-col gap-3 rounded-[32px] border border-silver bg-white p-6 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Panel</h2>
          <p className="text-sm text-muted">Resumen de operaciones y métricas.</p>
        </div>
      </div>
    </div>
  )
}
