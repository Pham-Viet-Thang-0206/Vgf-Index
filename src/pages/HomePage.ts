import { getMarketSummary } from "../api/public"
import { DataStatusBar } from "../components/DataStatusBar"
import { PriceCard } from "../components/PriceCard"
export function HomePage(): string {
  return `
    <section class="w-full bg-surface">
      ${DataStatusBar()}
    </section>
    <!-- Content -->
    <section>
      <div class="container">
        <div id="Summary-Content" class="">
          <div class="flex items-center gap-2 text-xs text-text-secondary">
              
            ${PriceCard()}
            </div>
        </div>
      </div>
    </section>
  `
}

export async function loadMarketSummary(): Promise<void> {
  const container = document.querySelector<HTMLDivElement>("#Summary-Content")
  if (!container) return
  try {
    const response = await getMarketSummary()
    const data = response.data
    
  } catch (error) {
    console.error('Lỗi khi lấy dữ liệu Summary', error)

    container.innerHTML = `
      <p class="text-sm text-danger">
        Không thể tải dữ liệu Summary.
      </p>
    `
  }
}