
import { getMarketSummary } from '../api/public'
import { DataStatusBar } from '../components/DataStatusBar'
import { PriceCard } from '../components/PriceCard'
import { customData } from '../utils/customData'

export function HomePage(): string {
  return `
    <section class="w-full bg-surface">
      ${DataStatusBar()}
    </section>

    <section>
      <div class="container">
        <div id="Summary-Content">
          <div class="flex items-center gap-2 text-xs text-text-secondary">
            Đang tải dữ liệu thị trường...
          </div>
        </div>
      </div>
    </section>
  `
}

export async function loadMarketSummary(): Promise<void> {
  const container = document.querySelector('#Summary-Content')

  if (!container) return

  try {
    const response = await getMarketSummary()
    const data = response.data
    console.log('SJC sparkline:', data.gold[0].sparkline)
    console.log('Fuel sparkline:', data.fuel[0].sparkline)

    const result = customData(data)


    const goldCards = result.gold.map((item) => {
      return PriceCard({
        kind: 'GOLD',
        item,
      })
    })


    const fuelCards = result.fuel.map((item) => {
      return PriceCard({
        kind: 'FUEL',
        item,
      })
    })


    container.innerHTML = `
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-4">
        ${goldCards.join('')}
        ${fuelCards.join('')}
      </div>
    `
  } catch (error) {
    console.error('Không thể tải dữ liệu thị trường:', error)

    container.innerHTML = `
      <p class="py-6 text-center text-sm text-danger">
        Không thể tải dữ liệu thị trường. Vui lòng thử lại.
      </p>
    `
  }
}
