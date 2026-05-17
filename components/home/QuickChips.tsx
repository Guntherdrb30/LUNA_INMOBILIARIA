
export function QuickChips() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {['Alquilar', 'Comprar', 'Airbnb', 'Propiedades premium'].map((chip) => (
        <div key={chip} className="rounded-3xl border border-silver bg-white px-5 py-4 text-center text-sm font-medium text-text shadow-sm">{chip}</div>
      ))}
    </div>
  )
}
