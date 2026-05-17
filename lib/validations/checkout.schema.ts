
import { z } from 'zod'

export const checkoutSchema = z.object({
  propertyId: z.string().uuid(),
  paymentMethod: z.string(),
  currency: z.enum(['USD', 'VES'])
})
