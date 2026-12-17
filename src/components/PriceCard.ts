import { customData } from "../utils/customData"
import { getMarketSummary } from "../api/public"

export function PriceCard(): string {
  return `
    <div class="container">
  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-4">

    <!-- ========== THẺ 1: VÀNG SJC ========== -->
    <article class="rounded-xl border border-border bg-surface p-3 md:p-4 xl:p-5">
      <div class="flex items-start justify-between gap-2">
        <div class="flex min-w-0 gap-3">
          <span class="grid h-8 w-8 shrink-0 place-items-center rounded bg-surface-tertiary text-[10px] font-bold text-gold xl:h-9 xl:w-9 xl:text-xs">SJC</span>
          <div class="min-w-0">
            <h3 class="font-jakarta text-sm font-bold leading-snug text-text-primary md:text-base xl:text-lg">Vàng SJC Miếng 999.9</h3>
            <p class="text-[11px] text-text-secondary md:text-xs xl:text-sm">Quy chuẩn 1 Lượng (10 Chỉ)</p>
          </div>
        </div>
        <span class="shrink-0 rounded bg-success/10 px-2 py-1 text-[11px] font-bold text-success md:text-xs xl:text-sm">↗ +0.56%</span>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 rounded-lg bg-background p-3 md:mt-4 md:p-4">
        <div>
          <p class="text-[10px] font-semibold uppercase text-text-muted md:text-[11px] xl:text-xs">Giá mua vào</p>
          <p class="text-base font-bold text-text-primary md:text-lg xl:text-xl">87.500.000</p>
          <p class="text-[10px] text-text-muted md:text-xs">đ/lượng</p>
        </div>
        <div class="text-right">
          <p class="text-[10px] font-semibold uppercase text-gold md:text-[11px] xl:text-xs">Giá bán ra</p>
          <p class="text-xl font-bold text-gold md:text-2xl xl:text-3xl">89.500.000</p>
          <p class="text-[10px] font-semibold text-gold md:text-xs">đ/lượng</p>
        </div>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 md:mt-4">
        <div class="space-y-1 text-[11px] md:text-xs xl:text-sm">
          <p class="font-semibold text-success">↗ +500.000 đ</p>
          <p class="text-text-secondary">Spread: 2.000.000 đ</p>
        </div>
        <svg class="h-7 w-16 shrink-0 overflow-visible text-success md:h-8 md:w-20 xl:h-10 xl:w-24" viewBox="0 0 80 32" fill="none" preserveAspectRatio="none">
          <polygon points="0,26 14,20 26,23 40,10 52,15 66,6 80,2 80,32 0,32" fill="currentColor" fill-opacity="0.15" />
          <polyline points="0,26 14,20 26,23 40,10 52,15 66,6 80,2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
        </svg>
      </div>
    </article>

    <!-- ========== THẺ 2: NHẪN DOJI ========== -->
    <article class="rounded-xl border border-border bg-surface p-3 md:p-4 xl:p-5">
      <div class="flex items-start justify-between gap-2">
        <div class="flex min-w-0 gap-3">
          <span class="grid h-8 w-8 shrink-0 place-items-center rounded bg-surface-tertiary text-[10px] font-bold text-gold xl:h-9 xl:w-9 xl:text-xs">DOJI</span>
          <div class="min-w-0">
            <h3 class="font-jakarta text-sm font-bold leading-snug text-text-primary md:text-base xl:text-lg">Nhẫn Hưng Thịnh Vượng</h3>
            <p class="text-[11px] text-text-secondary md:text-xs xl:text-sm">DOJI 999.9 Nguyên Ví</p>
          </div>
        </div>
        <span class="shrink-0 rounded bg-success/10 px-2 py-1 text-[11px] font-bold text-success md:text-xs xl:text-sm">↗ +0.45%</span>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 rounded-lg bg-background p-3 md:mt-4 md:p-4">
        <div>
          <p class="text-[10px] font-semibold uppercase text-text-muted md:text-[11px] xl:text-xs">Giá mua vào</p>
          <p class="text-base font-bold text-text-primary md:text-lg xl:text-xl">87.700.000</p>
          <p class="text-[10px] text-text-muted md:text-xs">đ/lượng</p>
        </div>
        <div class="text-right">
          <p class="text-[10px] font-semibold uppercase text-gold md:text-[11px] xl:text-xs">Giá bán ra</p>
          <p class="text-xl font-bold text-gold md:text-2xl xl:text-3xl">88.700.000</p>
          <p class="text-[10px] font-semibold text-gold md:text-xs">đ/lượng</p>
        </div>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 md:mt-4">
        <div class="space-y-1 text-[11px] md:text-xs xl:text-sm">
          <p class="font-semibold text-success">↗ +400.000 đ</p>
          <p class="text-text-secondary">Spread: 1.000.000 đ</p>
        </div>
        <svg class="h-7 w-16 shrink-0 overflow-visible text-success md:h-8 md:w-20 xl:h-10 xl:w-24" viewBox="0 0 80 32" fill="none" preserveAspectRatio="none">
          <polygon points="0,28 14,24 28,26 42,18 56,20 68,10 80,6 80,32 0,32" fill="currentColor" fill-opacity="0.15" />
          <polyline points="0,28 14,24 28,26 42,18 56,20 68,10 80,6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
        </svg>
      </div>
    </article>

    <!-- ========== THẺ 3: XĂNG RON 95-III ========== -->
    <article class="rounded-xl border border-border bg-surface p-3 md:p-4 xl:p-5">
      <div class="flex items-start justify-between gap-2">
        <div class="flex min-w-0 gap-3">
          <span class="grid h-8 w-8 shrink-0 place-items-center rounded bg-info/10 text-[10px] font-bold text-info xl:h-9 xl:w-9 xl:text-xs">PLX</span>
          <div class="min-w-0">
            <h3 class="font-jakarta text-sm font-bold leading-snug text-text-primary md:text-base xl:text-lg">Xăng RON 95-III</h3>
            <p class="text-[11px] text-text-secondary md:text-xs xl:text-sm">Petrolimex Toàn Quốc (Vùng 1)</p>
          </div>
        </div>
        <span class="shrink-0 rounded bg-danger/10 px-2 py-1 text-[11px] font-bold text-danger md:text-xs xl:text-sm">↘ -0.83%</span>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 rounded-lg bg-background p-3 md:mt-4 md:p-4">
        <div>
          <p class="text-[10px] font-semibold uppercase text-text-muted md:text-[11px] xl:text-xs">Giá niêm yết</p>
          <p class="text-xl font-bold text-info md:text-2xl xl:text-3xl">21.530</p>
          <p class="text-[10px] text-text-muted md:text-xs">đồng / lít</p>
        </div>
        <div class="space-y-1 text-right text-[11px] md:text-xs xl:text-sm">
          <p class="font-semibold text-danger">↘ -180 đ</p>
          <p class="text-text-secondary">Vùng 2: 21.960 đ</p>
        </div>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 md:mt-4">
        <p class="flex items-center gap-1.5 text-[11px] text-text-secondary md:text-xs xl:text-sm">
          <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
          15:00 Thứ Năm
        </p>
        <svg class="h-7 w-16 shrink-0 overflow-visible text-danger md:h-8 md:w-20 xl:h-10 xl:w-24" viewBox="0 0 80 32" fill="none" preserveAspectRatio="none">
          <polygon points="0,6 14,5 28,12 42,14 56,20 68,24 80,28 80,32 0,32" fill="currentColor" fill-opacity="0.15" />
          <polyline points="0,6 14,5 28,12 42,14 56,20 68,24 80,28" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
        </svg>
      </div>
    </article>

    <!-- ========== THẺ 4: DẦU DO 0.05S-II ========== -->
    <article class="rounded-xl border border-border bg-surface p-3 md:p-4 xl:p-5">
      <div class="flex items-start justify-between gap-2">
        <div class="flex min-w-0 gap-3">
          <span class="grid h-8 w-8 shrink-0 place-items-center rounded bg-info/10 text-[10px] font-bold text-info xl:h-9 xl:w-9 xl:text-xs">OIL</span>
          <div class="min-w-0">
            <h3 class="font-jakarta text-sm font-bold leading-snug text-text-primary md:text-base xl:text-lg">Dầu DO 0.05S-II</h3>
            <p class="text-[11px] text-text-secondary md:text-xs xl:text-sm">Nhiên liệu vận tải đường bộ</p>
          </div>
        </div>
        <span class="shrink-0 rounded bg-danger/10 px-2 py-1 text-[11px] font-bold text-danger md:text-xs xl:text-sm">↘ -0.61%</span>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 rounded-lg bg-background p-3 md:mt-4 md:p-4">
        <div>
          <p class="text-[10px] font-semibold uppercase text-text-muted md:text-[11px] xl:text-xs">Giá niêm yết</p>
          <p class="text-xl font-bold text-info md:text-2xl xl:text-3xl">19.620</p>
          <p class="text-[10px] text-text-muted md:text-xs">đồng / lít</p>
        </div>
        <div class="space-y-1 text-right text-[11px] md:text-xs xl:text-sm">
          <p class="font-semibold text-danger">↘ -120 đ</p>
          <p class="text-text-secondary">Vùng 2: 20.010 đ</p>
        </div>
      </div>

      <div class="mt-3 flex items-end justify-between gap-3 md:mt-4">
        <p class="flex items-center gap-1.5 text-[11px] text-text-secondary md:text-xs xl:text-sm">
          <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="22" y2="22" /><line x1="6" x2="6" y1="18" y2="11" /><line x1="10" x2="10" y1="18" y2="11" /><line x1="14" x2="14" y1="18" y2="11" /><line x1="18" x2="18" y1="18" y2="11" /><polygon points="12 2 20 7 4 7" /></svg>
          Bộ Công Thương
        </p>
        <svg class="h-7 w-16 shrink-0 overflow-visible text-danger md:h-8 md:w-20 xl:h-10 xl:w-24" viewBox="0 0 80 32" fill="none" preserveAspectRatio="none">
          <polygon points="0,6 16,6 30,10 44,13 58,18 70,22 80,26 80,32 0,32" fill="currentColor" fill-opacity="0.15" />
          <polyline points="0,6 16,6 30,10 44,13 58,18 70,22 80,26" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
        </svg>
      </div>
    </article>

  </div>
</div>
  `
}