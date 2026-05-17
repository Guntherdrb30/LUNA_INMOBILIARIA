
export function getKycStatusLabel(status: string) {
  return status ? status.toUpperCase() : 'PENDING'
}
