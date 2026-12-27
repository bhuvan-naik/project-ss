import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Card from '../components/Card'
import PageHeader from '../components/ui/PageHeader'
import { CHECKLIST, MYTHS, STAGES } from '../data/awareness'

const KEY = 'rwh.checklist.v1'
export default function Awareness() {
  const [sel, setSel] = useState(0)
  const [done, setDone] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, boolean> } catch { return {} }
  })
  const [open, setOpen] = useState<number | null>(null)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(done)) } catch { /* ignore */ } }, [done])
  const s = STAGES[sel]

  return (
    <div className="space-y-8">
      <PageHeader title="Awareness hub">Follow the water from roof to ground. Select a stage to learn what it does.</PageHeader>

      <div className="grid gap-5 grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Card title="How a rainwater system flows">
          <div className="overflow-x-auto">
            <svg viewBox="0 0 900 150" className="min-w-[640px]" role="group" aria-label="Rainwater harvesting flow diagram">
              {STAGES.map((st, i) => {
                const x = 10 + i * 178, active = i === sel
                return (
                  <g key={st.id}>
                    {i > 0 && <path d={`M${x - 28} 75 H${x - 4}`} stroke="#06B6D4" strokeWidth="3" markerEnd="url(#arr)" />}
                    <g role="button" tabIndex={0} aria-pressed={active} aria-label={st.name} onClick={() => setSel(i)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(i) } }} className="flow-stage cursor-pointer">
                      <rect x={x} y={30} width={140} height={90} rx={16} fill={active ? '#0F766E' : '#fff'} stroke={active ? '#0F766E' : '#CBD5E1'} strokeWidth="2" />
                      <text x={x + 70} y={70} textAnchor="middle" fontSize="13" fontWeight="700" fill={active ? '#fff' : '#0F172A'}>{st.name.split(' ').slice(0, 2).join(' ')}</text>
                      <text x={x + 70} y={90} textAnchor="middle" fontSize="13" fontWeight="700" fill={active ? '#fff' : '#0F172A'}>{st.name.split(' ').slice(2).join(' ')}</text>
                    </g>
                  </g>
                )
              })}
              <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#06B6D4" /></marker></defs>
            </svg>
          </div>
        </Card>
        <Card title={s.name} className="border-brand-200">
          <dl className="space-y-3 text-sm">
            <div><dt className="font-semibold text-brand-800">Purpose</dt><dd className="text-slate-700">{s.purpose}</dd></div>
            <div><dt className="font-semibold text-brand-800">Typical cost</dt><dd className="text-slate-700 tabular-nums">{s.cost}</dd></div>
            <div><dt className="font-semibold text-brand-800">Maintenance tip</dt><dd className="text-slate-700">{s.tip}</dd></div>
          </dl>
        </Card>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {CHECKLIST.map((c) => {
          const n = c.items.filter((_, i) => done[`${c.phase}-${i}`]).length
          return (
            <Card key={c.phase} title={c.phase}>
              <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-emerald-500 transition-all" style={{ width: `${(n / c.items.length) * 100}%` }} /></div>
              <ul className="space-y-2">
                {c.items.map((it, i) => {
                  const k = `${c.phase}-${i}`
                  return <li key={k}><label className="flex cursor-pointer items-start gap-2 text-sm"><input type="checkbox" className="mt-0.5 h-4 w-4 accent-brand-700" checked={!!done[k]} onChange={() => setDone((d) => ({ ...d, [k]: !d[k] }))} /><span className={done[k] ? 'text-slate-500 line-through' : ''}>{it}</span></label></li>
                })}
              </ul>
            </Card>
          )
        })}
      </div>

      <Card title="Myths vs. facts">
        <div className="divide-y divide-slate-100">
          {MYTHS.map((m, i) => (
            <div key={m.myth}>
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-3 py-3 text-left font-medium">
                <span>Myth: {m.myth}</span><ChevronDown className={`h-5 w-5 shrink-0 text-brand-700 transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden />
              </button>
              {open === i && <p className="pb-3 text-sm text-slate-600"><span className="font-semibold text-emerald-700">Fact: </span>{m.fact}</p>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
