
export function formatUsd(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export function formatBs(amount: number) {
  return new Intl.NumberFormat('es-VE', { style: 'currency', currency: 'VES' }).format(amount)
}
