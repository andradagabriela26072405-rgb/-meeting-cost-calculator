// 8 hours × 5 days × 48 weeks. Keeping this central prevents UI calculations drifting.
export const WORKING_SECONDS_PER_YEAR = 8 * 60 * 60 * 5 * 48

export function secondsToClock(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0')
  const seconds = (totalSeconds % 60).toString().padStart(2, '0')
  return `${minutes}:${seconds}`
}

export function formatMoney(value, currency) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency', currency, maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0)
}

export function getRate(totalSalary) {
  return Math.max(0, totalSalary) / WORKING_SECONDS_PER_YEAR
}
