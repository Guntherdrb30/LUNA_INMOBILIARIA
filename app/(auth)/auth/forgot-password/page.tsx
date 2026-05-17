
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm'

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto max-w-2xl rounded-[32px] border border-silver bg-white p-8 shadow-card">
      <h1 className="text-3xl font-semibold">Recuperar contraseña</h1>
      <p className="mt-2 text-muted">Introduce tu correo para recibir un enlace seguro de recuperación.</p>
      <ForgotPasswordForm />
    </div>
  )
}
