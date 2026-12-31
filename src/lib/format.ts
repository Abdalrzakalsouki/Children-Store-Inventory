const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })

export const formatPrice = (price: number) => euro.format(price)

/** Change against the previous week, e.g. "+8%" or "−3%". */
export function formatChange(current: number, previous: number) {
  const percent = Math.round(((current - previous) / previous) * 100)
  return `${percent < 0 ? '−' : '+'}${Math.abs(percent)}%`
}
