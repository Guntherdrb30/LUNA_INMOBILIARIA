
'use client'
import { useForm } from 'react-hook-form'

export function RechargeTokensForm() {
  const { register, handleSubmit } = useForm()
  const onSubmit = (data: any) => console.log('recharge', data)
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-[32px] border border-silver bg-white p-8 shadow-card">
      <label className="block text-sm font-medium">
        <span>Monto USD</span>
        <input type="number" step="0.01" {...register('amountUsd')} className="mt-2 w-full rounded-3xl border border-silver bg-surface px-4 py-3" />
      </label>
      <button type="submit" className="rounded-full bg-lunar-500 px-6 py-3 text-white">Recargar tokens</button>
    </form>
  )
}
