
const blockedTerms = ['whatsapp', 'telegram', 'http', 'https', 'www.', '+58', 'tel:']

export function isMessageAllowed(message: string) {
  const normalized = message.toLowerCase()
  return !blockedTerms.some((term) => normalized.includes(term))
}
