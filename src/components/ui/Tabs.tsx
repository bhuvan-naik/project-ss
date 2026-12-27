import { useRef, type KeyboardEvent } from 'react'

interface Props<T extends string> { tabs: readonly { id: T; label: string }[]; value: T; onChange: (id: T) => void; label: string }

/** Panels must use id `panel-<id>` and aria-labelledby `tab-<id>`. */
export default function Tabs<T extends string>({ tabs, value, onChange, label }: Props<T>) {
  const list = useRef<HTMLDivElement>(null)
  const onKey = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    const next = tabs[(tabs.findIndex((t) => t.id === value) + step + tabs.length) % tabs.length].id
    onChange(next)
    list.current?.querySelector<HTMLButtonElement>(`#tab-${next}`)?.focus()
  }
  return (
    <div ref={list} role="tablist" aria-label={label} onKeyDown={onKey} className="flex gap-6 border-b border-slate-200">
      {tabs.map((t) => (
        <button key={t.id} id={`tab-${t.id}`} type="button" role="tab" aria-selected={t.id === value} aria-controls={`panel-${t.id}`}
          tabIndex={t.id === value ? 0 : -1} onClick={() => onChange(t.id)}
          className={`-mb-px border-b-2 px-1 py-3 text-sm font-semibold transition ${t.id === value ? 'border-brand-700 text-brand-800' : 'border-transparent text-slate-600 hover:text-slate-900'}`}>
          {t.label}
        </button>
      ))}
    </div>
  )
}
