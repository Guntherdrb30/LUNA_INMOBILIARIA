
export function logger(message: string) {
  console.log(`[LUNA] ${new Date().toISOString()} - ${message}`)
}
