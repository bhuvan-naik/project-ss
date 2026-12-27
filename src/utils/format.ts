export const num = (n: number) => Math.round(n).toLocaleString('en-IN')
export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')
/** Keeps one decimal, so quantity × rate matches the amount (e.g. a 1.5 m³ pit). */
export const qty = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 1 })
export const paybackText = (years: number) => (Number.isFinite(years) && years < 100 ? `${years.toFixed(1)} yrs` : '—')
