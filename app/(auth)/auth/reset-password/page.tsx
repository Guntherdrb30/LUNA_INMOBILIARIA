
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm'

export default function ResetPasswordPage() {
  return (
    <div className="mx-auto max-w-2xl rounded-[32px] border border-silver bg-white p-8 shadow-card">
      <h1 className="text-3xl font-semibold">Restablecer contraseña</h1>
      <p className="mt-2 text-muted">Crea una nueva contraseña segura para tu cuenta.</p>
      <ResetPasswordForm />
    </div>
  )
}
