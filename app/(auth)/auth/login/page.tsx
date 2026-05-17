
import { LoginForm } from '@/components/auth/LoginForm'

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-2xl rounded-[32px] border border-silver bg-white p-8 shadow-card">
      <h1 className="text-3xl font-semibold">Inicia sesión</h1>
      <p className="mt-2 text-muted">Accede a tu cuenta y administra tus propiedades con LUNA.</p>
      <LoginForm />
    </div>
  )
}
