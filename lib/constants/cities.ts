
export const CITIES = ['Caracas', 'Lechería', 'Margarita', 'Valencia'] as const
export type City = (typeof CITIES)[number]
