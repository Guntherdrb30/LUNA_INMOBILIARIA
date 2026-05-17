
export function Footer() {
  return (
    <footer className="border-t border-silver bg-white py-10">
      <div className="page-shell grid gap-6 lg:grid-cols-3">
        <div>
          <p className="text-lg font-semibold">LUNA</p>
          <p className="mt-3 max-w-md text-muted">Plataforma inmobiliaria inteligente para Venezuela con enfoque en seguridad, marketing y crecimiento.</p>
        </div>
        <div className="space-y-2 text-sm text-muted">
          <p>Venezuela</p>
          <p>Propiedades verificadas</p>
          <p>Alquileres seguros</p>
          <p>Recorridos 3D</p>
        </div>
        <div className="space-y-2 text-sm text-muted">
          <p>Soporte</p>
          <p>Política de privacidad</p>
          <p>Términos</p>
        </div>
      </div>
    </footer>
  )
}
