const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/**
 * Formats a numeric amount using Indian numbering (en-IN) and INR symbol (₹).
 * Examples: 499 -> "₹499", 1099 -> "₹1,099", 125000 -> "₹1,25,000"
 */
export function formatINR(amount) {
  const safe = Number.isFinite(Number(amount)) ? Math.round(Number(amount)) : 0
  return inrFormatter.format(safe)
}

export const FREE_SHIPPING_THRESHOLD = 1499
export const STANDARD_SHIPPING_FEE = 99
export const RITUAL_DISCOUNT_THRESHOLD = 1999
export const RITUAL_DISCOUNT_RATE = 0.1
