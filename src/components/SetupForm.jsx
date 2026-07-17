function Field({ label, children, hint }) {
  return <label className="block"><span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>{children}{hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}</label>
}

const inputClass = 'w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2.5 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-emerald-400'

export default function SetupForm({ setup, setSetup, disabled }) {
  const update = (key, value) => setSetup((old) => ({ ...old, [key]: value }))
  const individualMode = setup.mode === 'individual'
  const people = setup.people

  const updatePerson = (index, key, value) => setSetup((old) => ({
    ...old, people: old.people.map((person, personIndex) => personIndex === index ? { ...person, [key]: value } : person),
  }))

  return (
    <section className="card p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3"><div><p className="eyebrow">Meeting setup</p><h2 className="mt-1 text-xl font-semibold">Who is in the room?</h2></div><span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">Live calculator</span></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Costing method"><select className={inputClass} value={setup.mode} disabled={disabled} onChange={(e) => update('mode', e.target.value)}><option value="average">Average salary</option><option value="individual">Individual salaries</option></select></Field>
        <Field label="Currency"><select className={inputClass} value={setup.currency} disabled={disabled} onChange={(e) => update('currency', e.target.value)}>{['USD', 'EUR', 'GBP', 'RON'].map((currency) => <option key={currency}>{currency}</option>)}</select></Field>
        {!individualMode && <><Field label="Participants" hint="People attending this meeting"><input className={inputClass} min="0" type="number" value={setup.participants} disabled={disabled} onChange={(e) => update('participants', e.target.value)} /></Field><Field label="Average annual salary" hint="Per participant, before tax"><input className={inputClass} min="0" type="number" value={setup.averageSalary} disabled={disabled} onChange={(e) => update('averageSalary', e.target.value)} /></Field></>}
      </div>
      {individualMode && <div className="mt-4 space-y-2"><div className="flex items-center justify-between"><span className="text-sm font-medium text-slate-300">Participants</span><button type="button" disabled={disabled} onClick={() => setSetup((old) => ({ ...old, people: [...old.people, { name: '', salary: '' }] }))} className="text-sm font-semibold text-emerald-300 hover:text-emerald-200">+ Add person</button></div>{people.map((person, index) => <div className="grid grid-cols-[1fr_1fr_auto] gap-2" key={index}><input aria-label={`Name ${index + 1}`} className={inputClass} placeholder="Name" value={person.name} disabled={disabled} onChange={(e) => updatePerson(index, 'name', e.target.value)} /><input aria-label={`Salary ${index + 1}`} className={inputClass} placeholder="Annual salary" min="0" type="number" value={person.salary} disabled={disabled} onChange={(e) => updatePerson(index, 'salary', e.target.value)} /><button type="button" aria-label="Remove participant" disabled={disabled || people.length === 1} onClick={() => setSetup((old) => ({ ...old, people: old.people.filter((_, personIndex) => personIndex !== index) }))} className="rounded-xl border border-white/10 px-3 text-slate-400 hover:border-rose-400 hover:text-rose-300">×</button></div>)}</div>}
      <Field label="Agenda or topic" hint="Give the advisor context before the meeting begins."><textarea className={`${inputClass} mt-4 min-h-24 resize-y`} placeholder="e.g., Decide the Q3 launch plan and assign owners..." value={setup.agenda} disabled={disabled} onChange={(e) => update('agenda', e.target.value)} /></Field>
    </section>
  )
}
