
'use client'
import { useForm } from 'react-hook-form'

interface RegisterFormValues {
  name: string
  email: string
  password: string
}

export function RegisterForm() {
  const { register, handleSubmit } = useForm<RegisterFormValues>()
  const onSubmit = (data: RegisterFormValues) => {
    console.log('register', data)
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
      <label className="block space-y-2 text-sm font-medium">
        <span>Nombre completo</span>
        <input {...register('name')} className="w-full rounded-3xl border border-silver bg-surface px-4 py-3 outline-none" />
      </label>
      <label className="block space-y-2 text-sm font-medium">
        <span>Email</span>
        <input type="email" {...register('email')} className="w-full rounded-3xl border border-silver bg-surface px-4 py-3 outline-none" />
      </label>
      <label className="block space-y-2 text-sm font-medium">
        <span>Contraseña</span>
        <input type="password" {...register('password')} className="w-full rounded-3xl border border-silver bg-surface px-4 py-3 outline-none" />
      </label>
      <button type="submit" className="w-full rounded-full bg-lunar-500 px-6 py-3 text-white">Crear cuenta</button>
    </form>
  )
}
