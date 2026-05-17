
import Link from 'next/link'
import { LunaLogo } from '@/components/brand/LunaLogo'

export function Header() {
  return (
    <header className="border-b border-silver bg-white/80 backdrop-blur-xl">
      <div className="page-shell flex items-center justify-between py-5">
        <Link href="/" className="flex items-center gap-3">
          <LunaLogo />
          <span className="text-xl font-semibold tracking-tight">LUNA</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-text">
          <Link href="/buscar">Buscar</Link>
          <Link href="/propiedades">Propiedades</Link>
          <Link href="/checkout/1">Publicar propiedad</Link>
          <Link href="/auth/login" className="rounded-full border border-lunar-500 px-4 py-2 text-lunar-600 transition hover:bg-lunar-50">
            Iniciar sesión
          </Link>
        </nav>
      </div>
    </header>
  )
}
