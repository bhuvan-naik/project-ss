import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import Card from '../components/Card'
import { inputClass, Segmented } from '../components/ui/Field'
import PageHeader from '../components/ui/PageHeader'
import { POLICIES } from '../data/policies'

const FILTERS = [{ id: 'all', label: 'All' }, { id: 'incentive', label: 'Has incentive' }, { id: 'penalty', label: 'Has penalty' }] as const

export default function Policies() {
  const [q, setQ] = useState('')
  const [f, setF] = useState<(typeof FILTERS)[number]['id']>('all')
  const list = useMemo(() => POLICIES.filter((p) => {
    const text = `${p.city} ${p.authority} ${p.state} ${p.mandatory}`.toLowerCase()
    return text.includes(q.toLowerCase()) && (f === 'all' || (f === 'incentive' ? p.incentive : p.penalty))
  }), [q, f])

  return (
    <div className="space-y-6">
      <PageHeader title="Policies & subsidies">Indicative summaries of city rules. Thresholds and rebates change, so confirm with the authority before you build.</PageHeader>
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" aria-hidden />
          <input aria-label="Search policies" placeholder="Search city, authority or state" value={q} onChange={(e) => setQ(e.target.value)} className={`${inputClass} !pl-9`} />
        </div>
        <Segmented label="Filter" options={FILTERS} value={f} onChange={setF} />
      </div>
      {list.length === 0 ? <Card><p className="text-slate-600">No policies match. Try a different city or clear the filter.</p></Card> : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <Card key={p.id} title={`${p.city} · ${p.authority}`}>
              <div className="mb-3 text-xs text-slate-500">{p.state}</div>
              <dl className="space-y-3 text-sm">
                <div><dt className="font-semibold">Where it applies</dt><dd className="text-slate-600">{p.mandatory}</dd></div>
                <div><dt className="font-semibold text-emerald-700">Incentive</dt><dd className="text-slate-600">{p.incentive ?? 'No specific rebate noted. Ask the authority.'}</dd></div>
                <div><dt className="font-semibold text-slate-900">Non-compliance</dt><dd className="text-slate-600">{p.penalty ?? 'No specific penalty noted.'}</dd></div>
              </dl>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
