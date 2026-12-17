import { get } from "./client"
import type { TickerItem, ApiResponse, MarketSummary } from "./types"

export function getTicker() {
  return get<ApiResponse<TickerItem[]>>('/api/v1/public/ticker')
}

export function getMarketSummary() {
  return get<ApiResponse<MarketSummary>>('/api/v1/public/market/summary')
}