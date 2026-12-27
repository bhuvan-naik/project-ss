import { useState } from 'react'
import { Pencil, SquarePen, Trash2 } from 'lucide-react'
import { resultFor } from '../../utils/assessment'
import { inr, num, paybackText } from '../../utils/format'
import type { Assessment } from '../../utils/storage'
import { Button, ButtonLink } from '../ui/Button'
import { inputClass } from '../ui/Field'

interface Props { roofs: Assessment[]; onRename: (id: string, label: string) => void; onDelete: (id: string) => void }

export default function RoofList({ roofs, ...rest }: Props) {
  return <ul className="divide-y divide-slate-100">{roofs.map((a) => <Row key={a.id} a={a} {...rest} />)}</ul>
}

function Row({ a, onRename, onDelete }: { a: Assessment } & Omit<Props, 'roofs'>) {
  const [mode, setMode] = useState<'view' | 'rename' | 'delete'>('view')
  const [name, setName] = useState(a.label)
  const r = resultFor(a)
  const submit = () => { if (name.trim()) { onRename(a.id, name.trim()); setMode('view') } }

  return (
    <li className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4 first:pt-0 last:pb-0">
      <div className="min-w-0 flex-1 basis-64">
        {mode === 'rename' ? (
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); submit() }}>
            <input autoFocus aria-label="Roof name" maxLength={60} className={inputClass} value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') setMode('view') }} />
            <Button type="submit" variant="primary" size="sm" disabled={!name.trim()}>Save</Button>
            <Button variant="ghost" size="sm" onClick={() => setMode('view')}>Cancel</Button>
          </form>
        ) : (
          <>
            <h3 className="break-words font-bold">{a.label}</h3>
            <p className="text-sm text-slate-600">{a.city}, {num(a.roofAreaSqm)} sq m, {a.goal}</p>
            <p className="mt-1 text-sm"><strong>{num(a.annualLiters)} L</strong> a year{r ? <>, {inr(r.annualSavings)} saved a year, {inr(r.totalCost)} to build, payback {paybackText(r.paybackYears)}</> : <span className="text-amber-800">. Saved before costs were recorded. Open it and save again to add them.</span>}</p>
          </>
        )}
      </div>
      {mode === 'view' && (
        <div className="flex flex-wrap gap-1">
          <ButtonLink to={`/calculator?edit=${encodeURIComponent(a.id)}`} variant="secondary" size="sm" aria-label={`Open ${a.label} in the calculator`}><SquarePen className="h-4 w-4" aria-hidden />Open</ButtonLink>
          <Button variant="ghost" size="sm" aria-label={`Rename ${a.label}`} onClick={() => { setName(a.label); setMode('rename') }}><Pencil className="h-4 w-4" aria-hidden />Rename</Button>
          <Button variant="ghost" size="sm" aria-label={`Delete ${a.label}`} onClick={() => setMode('delete')}><Trash2 className="h-4 w-4" aria-hidden />Delete</Button>
        </div>
      )}
      {mode === 'delete' && (
        <div role="group" aria-label={`Delete ${a.label}?`} className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold">Delete this roof?</span>
          <Button variant="danger" size="sm" onClick={() => onDelete(a.id)}>Delete</Button>
          <Button autoFocus size="sm" onClick={() => setMode('view')}>Keep it</Button>
        </div>
      )}
    </li>
  )
}
