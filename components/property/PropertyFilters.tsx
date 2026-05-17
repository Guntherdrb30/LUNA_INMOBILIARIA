
export function PropertyFilters() {
  return (
    <div className="mb-8 grid gap-4 rounded-[32px] border border-silver bg-white p-6 shadow-card sm:grid-cols-2 lg:grid-cols-4">
      {['Ciudad', 'Tipo', 'Operación', 'Precio'].map((label) => (
        <div key={label}>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">{label}</p>
          <div className="mt-2 rounded-3xl border border-silver bg-surface px-4 py-3 text-sm">Seleccionar</div>
        </div>
      ))}
    </div>
  )
}
