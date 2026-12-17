
import { getTicker } from '../api/public'
import { formatVND } from '../utils/format'

export function Ticker(): string {
  return `
    <section class="w-full overflow-hidden bg-background-secondary">
      <div class="container">
        <div class="flex w-full items-center gap-4 px-2 py-2 sm:gap-4 sm:px-3 sm:py-3 lg:gap-5 lg:px-4 xl:gap-6 xl:py-4 2xl:gap-8 2xl:py-5">

          <!-- LIVE LABEL -->
          <div class="flex shrink-0 items-center gap-1.5 text-[10px] font-bold tracking-wide text-gold sm:text-xs lg:text-sm 2xl:text-base">
            <div class="text-gold">
              <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.16667 9.33333C6.86389 9.33333 5.76042 8.88125 4.85625 7.97708C3.95208 7.07292 3.5 5.96944 3.5 4.66667C3.5 3.36389 3.95208 2.26042 4.85625 1.35625C5.76042 0.452083 6.86389 0 8.16667 0C9.46944 0 10.5729 0.452083 11.4771 1.35625C12.3812 2.26042 12.8333 3.36389 12.8333 4.66667C12.8333 5.96944 12.3812 7.07292 11.4771 7.97708C10.5729 8.88125 9.46944 9.33333 8.16667 9.33333V9.33333M3.5 9.1875C2.46944 8.91528 1.62847 8.36111 0.977083 7.525C0.325694 6.68889 0 5.73611 0 4.66667C0 3.59722 0.325694 2.64444 0.977083 1.80833C1.62847 0.972222 2.46944 0.418056 3.5 0.145833V1.37083C2.8 1.61389 2.23611 2.03681 1.80833 2.63958C1.38056 3.24236 1.16667 3.91806 1.16667 4.66667C1.16667 5.41528 1.38056 6.09097 1.80833 6.69375C2.23611 7.29653 2.8 7.71944 3.5 7.9625V9.1875V9.1875M8.16667 4.66667V4.66667V4.66667V4.66667V4.66667V4.66667V4.66667V4.66667V4.66667V4.66667M8.16667 8.16667C9.13889 8.16667 9.96528 7.82639 10.6458 7.14583C11.3264 6.46528 11.6667 5.63889 11.6667 4.66667C11.6667 3.69444 11.3264 2.86806 10.6458 2.1875C9.96528 1.50694 9.13889 1.16667 8.16667 1.16667C7.19444 1.16667 6.36806 1.50694 5.6875 2.1875C5.00694 2.86806 4.66667 3.69444 4.66667 4.66667C4.66667 5.63889 5.00694 6.46528 5.6875 7.14583C6.36806 7.82639 7.19444 8.16667 8.16667 8.16667V8.16667" fill="#F2CA50"/>
              </svg>
            </div>
            <span>LIVE VGF TICKER</span>
          </div>

          <!-- TICKER CONTENT -->
          <div class="min-w-0 flex-1 overflow-hidden" id="ticker-content">
            <div class="flex items-center gap-2 text-xs text-text-secondary">
              <span class="h-3 w-3 animate-spin rounded-full border-2 border-text-secondary border-t-transparent"></span>
              <span>Đang tải dữ liệu thị trường...</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  `
}

export async function loadTicker(): Promise<void> {
  const container = document.querySelector('#ticker-content')

  if (!container) return

  try {
    const response = await getTicker()
    const data = response.data

    const tickerItems = data
      .map((i) => {
        const price =
          i.kind === 'GOLD'
            ? `${(i.price / 1000000).toFixed(2)}M`
            : `${formatVND(i.price)}`

        const change =
          i.kind === 'GOLD'
            ? `${i.change > 0 ? '+' : ''}${(i.change / 1000).toFixed(0)}k`
            : `${i.change > 0 ? '+' : ''}${formatVND(i.change)}`

        const changeColor =
          i.trend === 'UP'
            ? 'text-success'
            : i.trend === 'DOWN'
              ? 'text-danger'
              : 'text-text-muted'

        return `
          <div class="flex shrink-0 items-center gap-1 whitespace-nowrap text-[10px] sm:gap-1.5 sm:text-xs lg:gap-2 lg:text-sm 2xl:text-base">
            <span class="text-text-secondary">${i.label}:</span>
            <span class="font-bold text-text-primary">${price}</span>
            <span class="font-semibold ${changeColor}">(${change})</span>
          </div>
        `
      })
      .join('')

    container.innerHTML = `
      <div class="ticker-track flex w-max">

        <div class="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6 lg:gap-8 lg:pr-8 2xl:gap-10 2xl:pr-10">
          ${tickerItems}
        </div>

        <div
          class="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6 lg:gap-8 lg:pr-8 2xl:gap-10 2xl:pr-10"
          aria-hidden="true"
        >
          ${tickerItems}
        </div>

      </div>
    `
  } catch (error) {
    console.error('Lỗi khi lấy dữ liệu Ticker:', error)

    container.innerHTML = `
      <p class="text-sm text-danger">
        Không thể tải dữ liệu giá thị trường.
      </p>
    `
  }
}


