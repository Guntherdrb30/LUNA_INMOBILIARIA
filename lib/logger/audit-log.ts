
export function auditLog(entry: string) {
  console.log(`[AUDIT] ${new Date().toISOString()} - ${entry}`)
}
