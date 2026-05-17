
import { z } from 'zod'

export const kycSchema = z.object({
  fullName: z.string().min(3),
  documentNumber: z.string().min(5),
  selfieUrl: z.string().url()
})
