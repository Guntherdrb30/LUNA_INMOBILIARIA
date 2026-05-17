
export function calculateRentalTotal(priceUsd: number, feePercentage: number) {
  return priceUsd * (1 + feePercentage)
}
