import { formatMoney, secondsToClock } from '../lib/meetingMath'

export default function LiveTimer({ elapsedSeconds, cost, currency, rate, status, onStart, onStop, canStart, error }) {
  const tone = cost >= 100 ? 'text-rose-400' : cost >= 35 ? 'text-amber-300' : 'text-emerald-300'
  const ring = cost >= 100 ? 'from-rose-500/25' : cost >= 35 ? 'from-amber-400/20' : 'from-emerald-400/20'
  return <section className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${ring} to-slate-950 p-6 text-center shadow-glow sm:p-10`}>
    <p className="eyebrow">{status === 'running' ? 'Meeting in progress' : status === 'stopped' ? 'Final meeting cost' : 'Ready when you are'}</p>
    <p className="mt-6 font-mono text-3xl font-medium tracking-tight text-slate-200 sm:text-4xl">{secondsToClock(elapsedSeconds)}</p>
    <p className={`my-3 break-words text-5xl font-black tracking-tighter transition-colors duration-500 sm:text-7xl ${tone}`}>{formatMoney(cost, currency)}</p>
    <p className="text-sm text-slate-400">{formatMoney(rate * 60, currency)} per minute</p>
    {error && <p className="mx-auto mt-5 max-w-md rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</p>}
    <div className="mt-7">{status === 'running' ? <button onClick={onStop} className="action-button bg-rose-500 text-white hover:bg-rose-400">Stop meeting</button> : <button disabled={!canStart} onClick={onStart} className="action-button bg-emerald-400 text-slate-950 hover:bg-emerald-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400">{status === 'stopped' ? 'Start new meeting' : 'Start meeting'}</button>}</div>
  </section>
}
