import type { MarketSummary, GoldItem, FuelItem } from '../api/types'

interface CustomData {
  gold: GoldItem[],
  fuel: FuelItem[]
}
export function customData(data: MarketSummary): CustomData {
  const gold = data.gold.filter((item) => {
    return item.code === 'SJC-M-01L' || item.code === 'DOJI-M-01L'
  })
  const fuel = data.fuel.filter((item) => {
    return item.code === 'PLX-R95-III' ||
      item.code === 'PLX-DO-001S'
  })
  
  return {
    gold,
    fuel
  }
}