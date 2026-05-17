
export const PROPERTY_TYPES = ['HOUSE', 'APARTMENT', 'LAND', 'COMMERCIAL', 'WAREHOUSE', 'OFFICE'] as const
export type PropertyType = (typeof PROPERTY_TYPES)[number]
