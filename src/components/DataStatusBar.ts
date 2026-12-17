export function DataStatusBar(): string {
  return `
    <div class="container">
      <div class="flex flex-col gap-2 rounded-lg bg-surface px-4 py-3 text-xs lg:flex-row lg:items-center lg:justify-between lg:gap-4">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span class="flex items-center gap-2 font-semibold text-success">
            <span class="h-2 w-2 rounded-full bg-success"></span>
            KÊNH DỮ LIỆU THỜI GIAN THỰC
          </span>
          <span class="flex items-center gap-1.5 text-text-secondary">
            <svg class="shrink-0 text-gold" width="15" height="14" viewBox="0 0 15 14" fill="none">
              <!-- giữ nguyên path SVG như cũ -->
            </svg>
            Nguồn: SJC, Doji, PNJ &amp; Petrolimex (Công bố liên bộ Công Thương - Tài Chính)
          </span>
        </div>

        <div class="flex flex-wrap items-center gap-x-5 gap-y-1 font-semibold">
          <span class="text-text-secondary">Chu kỳ cập nhật: <span class="text-gold">15s</span></span>
          <span class="text-gold">Độ trễ: &lt;120ms</span>
        </div>
      </div>
    </div>`
}