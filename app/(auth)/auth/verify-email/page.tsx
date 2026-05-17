
import { VerifyEmailNotice } from '@/components/auth/VerifyEmailNotice'

export default function VerifyEmailPage() {
  return (
    <div className="mx-auto max-w-2xl rounded-[32px] border border-silver bg-white p-8 shadow-card">
      <h1 className="text-3xl font-semibold">Verifica tu correo</h1>
      <p className="mt-2 text-muted">Confirma tu email para activar tu perfil y empezar a administrar propiedades.</p>
      <VerifyEmailNotice />
    </div>
  )
}
