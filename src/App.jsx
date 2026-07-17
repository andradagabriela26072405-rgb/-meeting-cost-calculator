import { useEffect, useMemo, useRef, useState } from 'react'
import SetupForm from './components/SetupForm'
import LiveTimer from './components/LiveTimer'
import ResultsSummary from './components/ResultsSummary'
import AIAdvisor from './components/AIAdvisor'
import { getRate } from './lib/meetingMath'

const initialSetup = { mode: 'average', participants: 5, averageSalary: 85000, currency: 'USD', agenda: '', people: [{ name: '', salary: '' }] }

export default function App() {
  const [setup, setSetup] = useState(initialSetup)
  const [status, setStatus] = useState('idle') // idle → running → stopped
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [finalMeeting, setFinalMeeting] = useState(null)
  const [formError, setFormError] = useState('')
  const [advisorStatus, setAdvisorStatus] = useState('idle')
  const [advice, setAdvice] = useState('')
  const intervalRef = useRef(null)

  // Derive cost inputs from either average or itemized salaries—never store duplicate totals.
  const { totalSalary, participantCount } = useMemo(() => {
    if (setup.mode === 'individual') {
      const validPeople = setup.people.filter((person) => Number(person.salary) > 0)
      return { totalSalary: validPeople.reduce((sum, person) => sum + Number(person.salary), 0), participantCount: validPeople.length }
    }
    const participants = Math.max(0, Number(setup.participants) || 0)
    return { totalSalary: participants * Math.max(0, Number(setup.averageSalary) || 0), participantCount: participants }
  }, [setup])
  const rate = getRate(totalSalary)
  const cost = rate * elapsedSeconds

  useEffect(() => () => clearInterval(intervalRef.current), [])

  function startMeeting() {
    if (!participantCount || !totalSalary) {
      setFormError('Add at least one participant and a salary greater than zero to start.')
      return
    }
    setFormError('')
    setAdvice('')
    setAdvisorStatus('idle')
    setElapsedSeconds(0)
    setFinalMeeting(null)
    setStatus('running')
    intervalRef.current = setInterval(() => setElapsedSeconds((seconds) => seconds + 1), 1000)
  }

  function stopMeeting() {
    clearInterval(intervalRef.current)
    intervalRef.current = null
    // Snapshot the derived values so a completed meeting stays auditable if setup changes later.
    setFinalMeeting({ elapsedSeconds, cost, rate, currency: setup.currency, participants: participantCount, agenda: setup.agenda })
    setStatus('stopped')
  }

  async function requestAdvice() {
    setAdvisorStatus('loading')
    setAdvice('')
    try {
      const response = await fetch('/api/meeting-advice', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agenda: finalMeeting.agenda, durationSeconds: finalMeeting.elapsedSeconds, cost: finalMeeting.cost, participants: finalMeeting.participants, currency: finalMeeting.currency }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error)
      setAdvice(result.advice)
    } catch (error) {
      setAdvice(`The AI advisor is unavailable right now. ${error.message || 'Please try again later.'}`)
    } finally { setAdvisorStatus('idle') }
  }

  const display = status === 'stopped' ? finalMeeting : { elapsedSeconds, cost, rate, currency: setup.currency }
  return <main className="min-h-screen px-4 py-7 sm:px-6 sm:py-10"><div className="mx-auto max-w-6xl"><header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">People ops toolkit</p><h1 className="mt-1 text-3xl font-black tracking-tight text-white sm:text-4xl">Meeting Cost Calculator</h1><p className="mt-2 max-w-xl text-slate-400">Make the invisible cost of conversations visible, one second at a time.</p></div><p className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400">Based on 1,920 working hours/year</p></header><div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]"><SetupForm setup={setup} setSetup={setSetup} disabled={status === 'running'} /><LiveTimer {...display} status={status} onStart={startMeeting} onStop={stopMeeting} canStart={participantCount > 0 && totalSalary > 0} error={formError} /></div>{status === 'stopped' && <div className="mt-5 space-y-5"><ResultsSummary {...finalMeeting} /><AIAdvisor status={advisorStatus} advice={advice} onRequest={requestAdvice} /></div>}<footer className="mt-10 text-center text-xs text-slate-600">Cost estimates are based on annual salary and configured working hours.</footer></div></main>
}
