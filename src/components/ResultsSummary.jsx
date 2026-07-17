import { formatMoney, secondsToClock } from '../lib/meetingMath'

export default function ResultsSummary({ elapsedSeconds, cost, rate, currency }) {
  const metrics = [
    ['Duration', secondsToClock(elapsedSeconds)], ['Meeting cost', formatMoney(cost, currency)], ['Cost per minute', formatMoney(rate * 60, currency)], ['Weekly, annualized', formatMoney(cost * 52, currency)], ['Monthly, annualized', formatMoney(cost * 12, currency)],
  ]
  return <section className="card p-5 sm:p-6"><p className="eyebrow">Results summary</p><h2 className="mt-1 text-xl font-semibold">The cost of this conversation</h2><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{metrics.map(([label, value]) => <div key={label} className="rounded-xl bg-white/5 p-3"><p className="text-xs text-slate-500">{label}</p><p className="mt-1 text-lg font-bold text-slate-100">{value}</p></div>)}</div></section>
}
