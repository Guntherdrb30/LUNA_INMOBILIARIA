
'use client'
import { useForm } from 'react-hook-form'

interface ResetPasswordFormValues {
  password: string
  confirmPassword: string
}

export function ResetPasswordForm() {
  const { register, handleSubmit } = useForm<ResetPasswordFormValues>()
  const onSubmit = (data: ResetPasswordFormValues) => {
    console.log('reset-password', data)
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
      <label className="block space-y-2 text-sm font-medium">
        <span>Nueva contraseña</span>
        <input type="password" {...register('password')} className="w-full rounded-3xl border border-silver bg-surface px-4 py-3 outline-none" />
      </label>
      <label className="block space-y-2 text-sm font-medium">
        <span>Confirmar contraseña</span>
        <input type="password" {...register('confirmPassword')} className="w-full rounded-3xl border border-silver bg-surface px-4 py-3 outline-none" />
      </label>
      <button type="submit" className="w-full rounded-full bg-lunar-500 px-6 py-3 text-white">Restablecer contraseña</button>
    </form>
  )
}
