
'use client'
import { useForm } from 'react-hook-form'

interface ForgotPasswordFormValues {
  email: string
}

export function ForgotPasswordForm() {
  const { register, handleSubmit } = useForm<ForgotPasswordFormValues>()
  const onSubmit = (data: ForgotPasswordFormValues) => {
    console.log('forgot-password', data)
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
      <label className="block space-y-2 text-sm font-medium">
        <span>Email</span>
        <input type="email" {...register('email')} className="w-full rounded-3xl border border-silver bg-surface px-4 py-3 outline-none" />
      </label>
      <button type="submit" className="w-full rounded-full bg-lunar-500 px-6 py-3 text-white">Enviar enlace</button>
    </form>
  )
}
