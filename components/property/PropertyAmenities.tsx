
export function PropertyAmenities() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {['Piscina', 'Seguridad 24/7', 'Estacionamiento', 'Cocina equipada', 'Nearby Metro'].map((item) => (
        <div key={item} className="rounded-3xl border border-silver bg-white px-4 py-3 text-sm">{item}</div>
      ))}
    </div>
  )
}
