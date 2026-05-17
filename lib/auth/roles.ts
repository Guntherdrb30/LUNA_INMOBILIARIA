
export const USER_ROLES = ['CLIENT', 'OWNER', 'AGENT', 'ADMIN', 'ROOT'] as const
export type UserRole = (typeof USER_ROLES)[number]
