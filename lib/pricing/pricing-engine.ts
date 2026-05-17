
export function calculatePriceBs(priceUsd: number, exchangeRate: number, markupPercentage: number) {
  return priceUsd * exchangeRate * (1 + markupPercentage)
}
