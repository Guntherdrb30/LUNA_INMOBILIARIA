
'use client'
import { useForm } from 'react-hook-form'

export function UploadPropertyForm() {
  const { register, handleSubmit } = useForm()
  const onSubmit = (data: any) => console.log('upload property', data)
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-[32px] border border-silver bg-white p-6 shadow-sm">
      <div>
        <label className="text-sm font-medium">Título</label>
        <input {...register('title')} className="mt-2 w-full rounded-3xl border border-silver bg-surface px-4 py-3" />
      </div>
      <button className="rounded-full bg-lunar-500 px-6 py-3 text-white">Subir propiedad</button>
    </form>
  )
}
