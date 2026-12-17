export function formatVND(price: number): string {
  const vnd = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0
  }).format(price);
  return vnd
}

export function formatPercent(changePCT: number): string {
  const pct = new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(changePCT)
  return `${changePCT > 0 ? "+" : ""}${pct}%`
}

export function formatTime(): string {
  const now = new Date()
  const dateVn = new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(now)
  return dateVn
}

export function formatNumber(n: number | null | undefined): string {
  return n == null ? '—' : n.toLocaleString('vi-VN')   // 89500000 -> '89.500.000'
}

export function formatSigned(n: number | null | undefined): string {
  if (n == null) return '—'
  return `${n > 0 ? '+' : ''}${formatNumber(n)}`        // số âm tự có dấu '-'
}