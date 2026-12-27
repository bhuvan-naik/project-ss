import { useState, type ReactNode } from 'react'

export const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm transition focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/25'

export function Field({ label, id, hint, children }: { label: string; id: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">{label}</label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
    </div>
  )
}

/** Number input that lets the user clear and retype; it reports 0 or more. */
export function NumberInput({ id, value, onChange, min = 0 }: { id: string; value: number; onChange: (n: number) => void; min?: number }) {
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <input id={id} type="number" inputMode="decimal" min={min} step="any" className={`${inputClass} tabular-nums`}
      value={draft ?? String(value)}
      onFocus={() => setDraft(String(value))}
      onBlur={() => setDraft(null)}
      onChange={(e) => { setDraft(e.target.value); const n = Number(e.target.value); onChange(Number.isFinite(n) ? Math.max(0, n) : 0) }} />
  )
}

interface SegProps<T extends string> { options: readonly { id: T; label: string }[]; value: T; onChange: (id: T) => void; label: string }
export function Segmented<T extends string>({ options, value, onChange, label }: SegProps<T>) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 text-sm">
      {options.map((o) => (
        <button key={o.id} type="button" onClick={() => onChange(o.id)} aria-pressed={o.id === value}
          className={`rounded-lg px-3 py-1.5 font-semibold transition ${o.id === value ? 'bg-white text-brand-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>{o.label}</button>
      ))}
    </div>
  )
}
