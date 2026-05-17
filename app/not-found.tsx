
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="page-shell flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-muted">Página no encontrada</p>
      <h1 className="mt-4 text-4xl font-semibold">Parece que te perdiste</h1>
      <p className="mt-3 max-w-xl text-muted">La página que buscas no existe todavía o fue movida. Regresa a LUNA y continúa explorando.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-lunar-500 px-6 py-3 text-white transition hover:bg-lunar-600">
        Volver al inicio
      </Link>
    </div>
  )
}
