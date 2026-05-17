
export interface MarketingWallet {
  balanceUsd: number
  totalDepositedUsd: number
  totalSpentUsd: number
}

export interface MarketingCampaign {
  id: string
  title: string
  status: string
  dailyBudgetUsd: number
  spentUsd: number
}
