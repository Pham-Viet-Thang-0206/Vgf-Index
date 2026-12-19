
import type { GoldItem, FuelItem } from '../api/types'

type PriceCardProps =
  | { kind: 'GOLD'; item: GoldItem }
  | { kind: 'FUEL'; item: FuelItem }


function formatPrice(price: number): string {
  return new Intl.NumberFormat('vi-VN').format(price)
}


function formatChange(value: number): string {
  const sign = value > 0 ? '+' : ''
  return `${sign}${formatPrice(value)}`
}


function getTrendClass(trend: 'UP' | 'DOWN' | 'FLAT'): string {
  if (trend === 'UP') return 'text-success'
  if (trend === 'DOWN') return 'text-danger'
  return 'text-text-secondary'
}


function getSparklinePoints(values: number[]): string {
  if (values.length === 0) return '0,16 80,16'

  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min

  return values.map((value, index) => {
    const x = values.length === 1 ? 40 : (index / (values.length - 1)) * 80
    const y = range === 0 ? 16 : 28 - ((value - min) / range) * 24

    return `${x},${y}`
  }).join(' ')
}


function renderSparkline(values: number[], trendClass: string): string {
  const points = getSparklinePoints(values)

  return `
    <svg class="h-7 w-16 shrink-0 overflow-visible ${trendClass} md:h-8 md:w-20 xl:h-10 xl:w-24"
      viewBox="0 0 80 32"
      fill="none"
      preserveAspectRatio="none">
      <polygon
        points="${points} 80,32 0,32"
        fill="currentColor"
        fill-opacity="0.15"
      />
      <polyline
        points="${points}"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        vector-effect="non-scaling-stroke"
      />
    </svg>
  `
}



function renderGoldCard(item: GoldItem): string {
  const trendClass = getTrendClass(item.trend)

  const arrow =
    item.trend === 'UP'
      ? `<svg width="6" height="6" viewBox="0 0 6 6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 5.83333L2.91667 0L5.83333 5.83333H0Z" fill="#58E7AA"/>
        </svg>`
      : item.trend === 'DOWN'
        ? `<svg width="6" height="3" viewBox="0 0 6 3" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.91667 2.91667L0 0H5.83333L2.91667 2.91667V2.91667" fill="#FFB4AB"/>
          </svg>`
        : `<svg width="6" height="2" viewBox="0 0 6 2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 1H6" stroke="#9CA3AF" stroke-width="1.5"/>
          </svg>`

  console.log(
    item.name,
    item.sparkline.map((point) => point.value)
  )

  return `
    <article class="rounded-xl border border-border bg-surface p-3 md:p-4 xl:p-5">
      <div class="flex items-start justify-between gap-2">
        <div class="flex min-w-0 gap-3">
          <span class="grid h-8 w-8 shrink-0 place-items-center rounded bg-surface-tertiary text-[10px] font-bold text-gold xl:h-9 xl:w-9 xl:text-xs">
            ${item.brand.shortName}
          </span>

          <div class="min-w-0">
            <h3 class="font-jakarta text-sm font-bold leading-snug text-text-primary md:text-base xl:text-lg">
              ${item.name}
            </h3>
            <p class="text-[11px] text-text-secondary md:text-xs xl:text-sm">
              ${item.subtitle ?? ''}
            </p>
          </div>
        </div>

        <span class="flex shrink-0 items-center gap-1 rounded bg-surface-tertiary px-2 py-1 text-[11px] font-bold ${trendClass} md:text-xs xl:text-sm">
          ${arrow}
          ${item.sellChangePct > 0 ? '+' : ''}${item.sellChangePct.toFixed(2)}%
        </span>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 rounded-lg bg-background p-3 md:mt-4 md:p-4">
        <div>
          <p class="text-[10px] font-semibold uppercase text-text-muted md:text-[11px] xl:text-xs">
            Giá mua vào
          </p>
          <p class="text-base font-bold text-text-primary md:text-lg xl:text-xl">
            ${formatPrice(item.buyPrice)}
          </p>
          <p class="text-[10px] text-text-muted md:text-xs">đ/lượng</p>
        </div>

        <div class="text-right">
          <p class="text-[10px] font-semibold uppercase text-gold md:text-[11px] xl:text-xs">
            Giá bán ra
          </p>
          <p class="text-xl font-bold text-gold md:text-2xl xl:text-3xl">
            ${formatPrice(item.sellPrice)}
          </p>
          <p class="text-[10px] font-semibold text-gold md:text-xs">đ/lượng</p>
        </div>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 md:mt-4">
        <div class="space-y-1 text-[11px] md:text-xs xl:text-sm">
          <p class="flex items-center gap-1 font-semibold ${trendClass}">
            ${arrow}
            ${formatChange(item.sellChange)} đ
          </p>
          <p class="text-text-secondary">
            Spread: ${formatPrice(item.spread)} đ
          </p>
        </div>

        ${renderSparkline(
    item.sparkline.map((point) => point.value),
    trendClass
  )}
      </div>
    </article>
  `
}


function renderFuelCard(item: FuelItem): string {
  const trendClass = getTrendClass(item.trend)
  const brandLabel = item.type === 'DIESEL' ? 'OIL' : 'PLX'

  const arrow =
    item.trend === 'UP'
      ? `<svg width="6" height="6" viewBox="0 0 6 6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 5.83333L2.91667 0L5.83333 5.83333H0Z" fill="#58E7AA"/>
        </svg>`
      : item.trend === 'DOWN'
        ? `<svg width="6" height="3" viewBox="0 0 6 3" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.91667 2.91667L0 0H5.83333L2.91667 2.91667V2.91667" fill="#FFB4AB"/>
          </svg>`
        : `<svg width="6" height="2" viewBox="0 0 6 2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 1H6" stroke="#9CA3AF" stroke-width="1.5"/>
          </svg>`

  console.log(
    item.name,
    item.sparkline.map((point) => point.value)
  )

  return `
    <article class="rounded-xl border border-border bg-surface p-3 md:p-4 xl:p-5">
      <div class="flex items-start justify-between gap-2">
        <div class="flex min-w-0 gap-3">
          <span class="grid h-8 w-8 shrink-0 place-items-center rounded bg-info/10 text-[10px] font-bold text-info xl:h-9 xl:w-9 xl:text-xs">
            ${brandLabel}
          </span>

          <div class="min-w-0">
            <h3 class="font-jakarta text-sm font-bold leading-snug text-text-primary md:text-base xl:text-lg">
              ${item.name}
            </h3>
            <p class="text-[11px] text-text-secondary md:text-xs xl:text-sm">
              ${item.standard}
            </p>
          </div>
        </div>

        <span class="flex shrink-0 items-center gap-1 rounded bg-surface-tertiary px-2 py-1 text-[11px] font-bold ${trendClass} md:text-xs xl:text-sm">
          ${arrow}
          ${item.changePct > 0 ? '+' : ''}${item.changePct.toFixed(2)}%
        </span>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 rounded-lg bg-background p-3 md:mt-4 md:p-4">
        <div>
          <p class="text-[10px] font-semibold uppercase text-text-muted md:text-[11px] xl:text-xs">
            Giá niêm yết
          </p>
          <p class="text-xl font-bold text-info md:text-2xl xl:text-3xl">
            ${formatPrice(item.zone1Price)}
          </p>
          <p class="text-[10px] text-text-muted md:text-xs">đồng / lít</p>
        </div>

        <div class="space-y-1 text-right text-[11px] md:text-xs xl:text-sm">
          <p class="flex items-center justify-end gap-1 font-semibold ${trendClass}">
            ${arrow}
            ${formatChange(item.change)} đ
          </p>
          <p class="text-text-secondary">
            Vùng 2: ${formatPrice(item.zone2Price)} đ
          </p>
        </div>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 md:mt-4">
        <p class="text-[11px] text-text-secondary md:text-xs xl:text-sm">
          ${item.unit === 'LIT' ? 'Đơn vị: đồng/lít' : item.unit}
        </p>

        ${renderSparkline(
    item.sparkline.map((point) => point.value),
    trendClass
  )}
      </div>
    </article>
  `
}



export function PriceCard(props: PriceCardProps): string {
  if (props.kind === 'GOLD') {
    return renderGoldCard(props.item)
  }

  return renderFuelCard(props.item)
}
