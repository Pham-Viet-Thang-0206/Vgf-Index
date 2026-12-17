interface TickerItem {
  kind: 'GOLD' | 'FUEL'
  code: string
  label: string
  unit: string
  price: number
  buyPrice: number | null
  sellPrice: number | null
  change: number
  changePct: number
  trend: 'UP' | 'DOWN' | 'FLAT'
}

interface ApiResponse<T> {
  success: boolean
  data: T
  meta: object
}

interface RouteConfig {
  path: string
  page: () => string
  layout: 'main' | 'admin' | 'none'
}

interface SparklineItem {
  date: string
  value: number
}

interface GoldBrand {
  code: string
  slug: string
  shortName: string
  logoUrl: string
}

interface GoldCategory {
  code: string
  slug: string
  name: string
  unit: string
}

interface GoldItem {
  code: string
  name: string
  subtitle: string | null
  brand: GoldBrand
  category: GoldCategory
  region: string
  unit: string
  productGroup: string
  purity: number
  packagingSizes: number[]
  laborFee: {
    amount: number
    unit: string
    text: string
  } | null
  stockStatus: string
  orderUrl: string | null
  isKey: boolean
  buyPrice: number
  sellPrice: number
  prevBuyPrice: number
  prevSellPrice: number
  spread: number
  spreadPct: number
  buyChange: number
  sellChange: number
  buyChangePct: number
  sellChangePct: number
  trend: 'UP' | 'DOWN' | 'FLAT'
  high30d: number
  low30d: number
  updatedAt: string
  sparkline: SparklineItem[]
}

interface FuelItem {
  code: string
  name: string
  type: string
  standard: string
  unit: string
  zone1Price: number
  zone2Price: number
  prevZone1Price: number
  change: number
  changePct: number
  trend: 'UP' | 'DOWN' | 'FLAT'
  sparkline: SparklineItem[]
}

interface WorldMarket {
  xauUsd: {
    type: string
    value: number
    unit: string
    change: number
    changePct: number
    source: string
    recordedAt: string
  }
  usdVnd: {
    type: string
    value: number
    unit: string
    change: number
    changePct: number
    source: string
    recordedAt: string
  }
  worldPricePerLuong: number
  sjcSellPrice: number
  gap: number
  gapPct: number
}

interface SjcSpread {
  today: number
  yesterday: number
  change: number
  changePct: number
  productCount: number
}

interface MarketSummary {
  gold: GoldItem[]
  fuel: FuelItem[]
  world: WorldMarket
  sjcSpread: SjcSpread
  updatedAt: string
}

export type {
  TickerItem,
  ApiResponse,
  RouteConfig,
  SparklineItem,
  GoldBrand,
  GoldCategory,
  GoldItem,
  FuelItem,
  WorldMarket,
  SjcSpread,
  MarketSummary
}