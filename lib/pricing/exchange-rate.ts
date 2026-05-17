
export function getDefaultExchangeRate() {
  return Number(process.env.DEFAULT_USD_VES_RATE || 40)
}
