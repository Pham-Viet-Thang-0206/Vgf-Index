
import logo from '../assets/logo.jpg'

export function Footer(): string {
  return `
    <footer class="bg-background text-text-secondary">

      <div class="container py-[26px]">

        <!-- Footer content -->
        <div class="
          grid grid-cols-1 gap-8 py-8
          sm:grid-cols-2
          lg:grid-cols-4 lg:gap-6
          2xl:gap-10 2xl:py-10
        ">

          <!-- Column 1: Brand -->
          <div class="flex flex-col gap-3">

            <a href="/" class="flex items-center gap-3">
              <img
                src="${logo}"
                alt="VGF Index"
                class="h-8 w-14 rounded object-cover 2xl:h-10 2xl:w-16"
              />

              <span class="font-jakarta text-lg font-bold text-gold 2xl:text-xl">
                VGF INDEX
              </span>
            </a>

            <p class="text-xs leading-relaxed text-text-secondary 2xl:text-sm">
              Hệ thống phân tích, giám sát và tổng hợp dữ liệu biến động của kim loại quý
              &amp; nhiên liệu năng lượng hàng đầu Việt Nam.
            </p>

            <div class="flex items-center gap-2 text-xs font-semibold text-text-secondary 2xl:text-sm">
              <span class="h-2 w-2 shrink-0 rounded-full bg-green-400"></span>
              <span>Đồng bộ máy chủ liên tục 30s/lần</span>
            </div>

          </div>

          <!-- Column 2: Data -->
          <div class="flex flex-col gap-3">

            <h3 class="font-jakarta text-sm font-bold text-text-primary 2xl:text-base">
              Cổng Dữ Liệu
            </h3>

            <div class="flex flex-col gap-2 text-xs text-text-secondary 2xl:text-sm">

              <p>Bảng giá SJC &amp; DOJI Toàn quốc</p>

              <p>Biểu giá xăng Dầu Petrolimex Vùng 1 &amp; 2</p>

              <p>Chu kỳ điều hành Quỹ BOG</p>

              <p>Bản tin phân tích vĩ mô liên ngành</p>

            </div>

          </div>

          <!-- Column 3: Partners -->
          <div class="flex flex-col gap-3">

            <h3 class="font-jakarta text-sm font-bold text-text-primary 2xl:text-base">
              Đối Tác &amp; Nguồn Dữ Liệu
            </h3>

            <div class="flex flex-wrap gap-2">

              <span class="rounded bg-surface px-2 py-1 text-xs font-semibold text-text-secondary 2xl:text-sm">
                Petrolimex
              </span>

              <span class="rounded bg-surface px-2 py-1 text-xs font-semibold text-text-secondary 2xl:text-sm">
                SJC Sài Gòn
              </span>

              <span class="rounded bg-surface px-2 py-1 text-xs font-semibold text-text-secondary 2xl:text-sm">
                Tập đoàn DOJI
              </span>

              <span class="rounded bg-surface px-2 py-1 text-xs font-semibold text-text-secondary 2xl:text-sm">
                PNJ
              </span>

              <span class="rounded bg-surface px-2 py-1 text-xs font-semibold text-text-secondary 2xl:text-sm">
                Bộ Công Thương (MOIT)
              </span>

              <span class="rounded bg-surface px-2 py-1 text-xs font-semibold text-text-secondary 2xl:text-sm">
                Bộ Tài Chính (MOF)
              </span>

            </div>

          </div>

          <!-- Column 4: Disclaimer -->
          <div class="flex flex-col gap-3">

            <h3 class="font-jakarta text-sm font-bold text-text-primary 2xl:text-base">
              Tuyên Bố Miễn Trừ
            </h3>

            <p class="text-xs leading-relaxed text-text-secondary 2xl:text-sm">
              Dữ liệu cung cấp mang tính chất tham khảo trực tiếp cho nhà đầu tư và người tiêu dùng.
              VGF Index không chịu trách nhiệm đối với các quyết định giao dịch phát sinh từ biến động bảng giá.
            </p>

          </div>

        </div>

        <!-- Footer bottom -->
        <div class="
          flex flex-col gap-4 rounded px-4 py-[9px] pl-2 pr-2  bg-surface
          text-xs text-text-secondary
          lg:flex-row lg:items-center lg:justify-between
          2xl:py-5 2xl:text-sm
        ">

          <p class="leading-relaxed">
            © 2025 Vietnam Gold &amp; Fuel Market Intelligence System (VGF Index).
            Bản quyền thuộc Cục Dữ liệu Tài chính số.
          </p>

          <div class="
            flex flex-wrap items-center gap-x-5 gap-y-2
            font-semibold
          ">

            <p>
              Cập nhật lần cuối:
              <span id="footer-clock" class="text-text-primary">
                15:30:45
              </span>
            </p>

            <a href="/privacy" class="text-gold hover:text-gold-dark">
              Điều khoản bảo mật
            </a>

            <a href="/api" class="text-gold hover:text-gold-dark">
              API Tích hợp
            </a>

          </div>

        </div>

      </div>

    </footer>
  `
}
