
import { RegisterForm } from '@/components/auth/RegisterForm'

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-2xl rounded-[32px] border border-silver bg-white p-8 shadow-card">
      <h1 className="text-3xl font-semibold">Crea tu cuenta</h1>
      <p className="mt-2 text-muted">Regístrate para comenzar a listar y explorar propiedades seguras en Venezuela.</p>
      <RegisterForm />
    </div>
  )
}
