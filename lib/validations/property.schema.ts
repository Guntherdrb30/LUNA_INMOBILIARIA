
import { z } from 'zod'
import { PROPERTY_TYPES } from '@/lib/property/property-types'

export const propertySchema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
  priceUsd: z.number().positive(),
  city: z.string().min(2),
  propertyType: z.enum(PROPERTY_TYPES),
  operationType: z.enum(['SALE', 'SHORT_RENT', 'LONG_RENT', 'COMMERCIAL_RENT'])
})
