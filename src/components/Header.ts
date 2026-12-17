
import logo from '../assets/logo.jpg'

const menu = [
  { href: '/', label: 'Tổng quan' },
  { href: '/gold', label: 'Bảng Giá Vàng' },
  { href: '/fuel', label: 'Giá Xăng Dầu' },
  { href: '/chart', label: 'Biểu Đồ Lịch Sử' },
  { href: '/gold', label: 'So Sánh & Yêu Thích' },
]

export function Header(): string {
  const path = window.location.pathname

  const items = menu
    .map((m) => {
      const active = path === m.href

      return `
        <a
          href="${m.href}"
          class="shrink-0 whitespace-nowrap rounded px-3 py-2 text-xs transition-colors hover:text-gold
          sm:px-4 sm:text-sm
          2xl:px-5 2xl:py-3 2xl:text-base
          ${active ? 'bg-white/10 text-gold' : 'text-text-secondary'}"
          
        >
          ${m.label}
        </a>
      `
    })
    .join('')

  return `
    <header class="bg-background">
      <div class="container">

        <div class="
          flex flex-wrap items-center justify-between
          gap-x-4 gap-y-3
          py-3
          sm:gap-x-5 sm:py-4
          lg:gap-x-6
          xl:flex-nowrap xl:gap-x-4 xl:py-5
          2xl:gap-x-6 2xl:py-6
          font-nav text-nav font-sans
        ">

          <!-- Logo -->
          <a
            href="/"
            class="
              order-1 flex shrink-0 items-center gap-2
              sm:gap-3
              2xl:gap-4
            "
          >
            <img
              src="${logo}"
              alt="VGF Index"
              class="
                h-8 w-14 rounded object-cover
                sm:h-9 sm:w-16
                2xl:h-12 2xl:w-20
              "
            />

            <div>
              <p class="
                font-bold font-jakarta leading-tight text-gold
                text-lg
                sm:text-xl
                2xl:text-2xl
              ">
                VGF INDEX
              </p>

              <p class="
                font-bold leading-tight tracking-wide text-gold-dark
                text-[10px]
                sm:text-xs
                2xl:text-sm
              ">
                Thị trường vàng &amp;<br />xăng dầu VN
              </p>
            </div>
          </a>

          <!-- Navigation -->
          <nav class="
            order-3 flex w-full min-w-0 items-center gap-1
            overflow-x-auto rounded bg-surface p-1
            sm:gap-2 sm:p-2
            xl:order-2 xl:w-auto xl:flex-1 xl:justify-between xl:overflow-visible
            2xl:gap-3 2xl:px-3
          ">
            ${items}
          </nav>

          <!-- Admin -->
          <a
            href="/admin/login"
            class="
              order-4 flex shrink-0 items-center gap-2 rounded
            bg-white/10 px-3 py-2 text-xs font-semibold text-text-primary
              sm:px-4 sm:text-sm
              2xl:px-5 2xl:py-3 2xl:text-base
              xl:order-3
            "
          >
            <span class="flex shrink-0 items-center">
              <svg
                width="15"
                height="15"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.33333 12V8H6.66667V9.33333H12V10.6667H6.66667V12H5.33333V12M0 10.6667V9.33333H4V10.6667H0V10.6667M2.66667 8V6.66667H0V5.33333H2.66667V4H4V8H2.66667V8M5.33333 6.66667V5.33333H12V6.66667H5.33333V6.66667M8 4V0H9.33333V1.33333H12V2.66667H9.33333V4H8V4M0 2.66667V1.33333H6.66667V2.66667H0V2.66667"
                  fill="#DBE1FF"
                />
              </svg>
            </span>

            <span class="whitespace-nowrap">Chế độ Quản trị</span>
          </a>

          <!-- Clock -->
          <div class="
            order-4 flex shrink-0 items-center gap-2 rounded
            bg-black px-3 py-2 text-xs font-semibold text-text-secondary
            lg:text-sm
            2xl:px-4 2xl:py-3 2xl:text-base
            xl:order-4
          ">
            <span class="h-2 w-2 shrink-0 rounded-full bg-green-400"></span>

            <span id="clock" class="whitespace-nowrap">
              15:30:45
            </span>
            <span>Hôm nay</span>
          </div>

          <!-- Actions -->
          <div class="
            order-2 flex shrink-0 items-center gap-2
            sm:gap-3
            xl:order-5
            2xl:gap-4
          ">

            <!-- Search -->
            <button
              type="button"
              aria-label="Tìm kiếm"
              class="
                flex h-8 w-8 items-center justify-center rounded bg-surface
                sm:h-9 sm:w-9
                2xl:h-11 2xl:w-11
              "
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.45 13.5L7.725 8.775C7.35 9.075 6.91875 9.3125 6.43125 9.4875C5.94375 9.6625 5.425 9.75 4.875 9.75C3.5125 9.75 2.35938 9.27813 1.41562 8.33438C0.471875 7.39063 0 6.2375 0 4.875C0 3.5125 0.471875 2.35938 1.41562 1.41562C2.35938 0.471875 3.5125 0 4.875 0C6.2375 0 7.39063 0.471875 8.33438 1.41562C9.27813 2.35938 9.75 3.5125 9.75 4.875C9.75 5.425 9.6625 5.94375 9.4875 6.43125C9.3125 6.91875 9.075 7.35 8.775 7.725L13.5 12.45L12.45 13.5V13.5M4.875 8.25C5.8125 8.25 6.60938 7.92188 7.26562 7.26562C7.92188 6.60938 8.25 5.8125 8.25 4.875C8.25 3.9375 7.92188 3.14062 7.26562 2.48438C6.60938 1.82812 5.8125 1.5 4.875 1.5C3.9375 1.5 3.14062 1.82812 2.48438 2.48438C1.82812 3.14062 1.5 3.9375 1.5 4.875C1.5 5.8125 1.82812 6.60938 2.48438 7.26562C3.14062 7.92188 3.9375 8.25 4.875 8.25V8.25"
                  fill="#D0C5AF"
                />
              </svg>
            </button>

            <!-- Bookmark -->
            <button
              type="button"
              aria-label="Yêu thích"
              class="
                relative flex h-8 w-8 items-center justify-center rounded bg-surface
                sm:h-9 sm:w-9
                2xl:h-11 2xl:w-11
              "
            >
              <svg
                width="12"
                height="15"
                viewBox="0 0 12 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 15V4.5C0 4.0875 0.146875 3.73438 0.440625 3.44062C0.734375 3.14687 1.0875 3 1.5 3H7.5C7.9125 3 8.26562 3.14687 8.55937 3.44062C8.85312 3.73438 9 4.0875 9 4.5V15L4.5 12.75L0 15V15M1.5 12.7312L4.5 11.1187L7.5 12.7312V4.5V4.5V4.5H1.5V4.5V4.5V12.7312V12.7312M10.5 12V1.5V1.5V1.5H2.25V0H10.5C10.9125 0 11.2656 0.146875 11.5594 0.440625C11.8531 0.734375 12 1.0875 12 1.5V12H10.5V12M1.5 4.5V4.5V4.5V4.5H7.5V4.5V4.5V4.5H4.5H1.5V4.5"
                  fill="#D0C5AF"
                />
              </svg>

              <span class="
                absolute -right-1 -top-1 rounded-full bg-gold
                px-1 text-[10px] font-bold text-black
              ">
                5
              </span>
            </button>

          </div>
        </div>
      </div>
    </header>
  `
}

