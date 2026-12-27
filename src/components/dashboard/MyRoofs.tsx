import { useMemo, useState } from 'react'
import { ArrowRight, Droplets, Hammer, IndianRupee, Timer } from 'lucide-react'
import { resultFor } from '../../utils/assessment'
import { inr, num, paybackText } from '../../utils/format'
import type { CalcResult } from '../../utils/rwhCalculator'
import type { Assessment } from '../../utils/storage'
import Card from '../Card'
import BarList from '../charts/BarList'
import MonthlyChart from '../charts/MonthlyChart'
import { ButtonLink } from '../ui/Button'
import { inputClass, Segmented } from '../ui/Field'
import StatTile from '../ui/StatTile'
import RoofList from './RoofList'

const METRICS = [
  { id: 'water', label: 'Water', value: (r: CalcResult) => r.annualHarvestable, text: (v: number) => `${num(v)} L`, note: 'Litres harvested per year.' },
  { id: 'savings', label: 'Savings', value: (r: CalcResult) => r.annualSavings, text: inr, note: 'Rupees saved per year.' },
  { id: 'cost', label: 'Cost', value: (r: CalcResult) => r.totalCost, text: inr, note: 'Estimated cost to build.' },
  { id: 'payback', label: 'Payback', value: (r: CalcResult) => r.paybackYears, text: paybackText, note: 'Years to earn back the cost. Shorter is better.' },
] as const
type MetricId = (typeof METRICS)[number]['id']

interface Props { roofs: Assessment[]; onRename: (id: string, label: string) => void; onDelete: (id: string) => void }

export default function MyRoofs({ roofs, onRename, onDelete }: Props) {
  const [picked, setPicked] = useState('')
  const [metricId, setMetricId] = useState<MetricId>('water')
  const full = useMemo(() => roofs.flatMap((roof) => { const result = resultFor(roof); return result ? [{ roof, result }] : [] }), [roofs])

  if (!roofs.length) {
    return (
      <Card className="py-12 text-center">
        <h2 className="text-xl font-bold">No roofs saved yet</h2>
        <p className="mx-auto mb-6 mt-2 max-w-md text-slate-600">Work out your first roof in the calculator and save it. Its water, savings and cost will appear here, and you can compare it with others.</p>
        <ButtonLink to="/calculator">Calculate a roof<ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>
      </Card>
    )
  }

  const water = roofs.reduce((s, a) => s + a.annualLiters, 0)
  const savings = full.reduce((s, x) => s + x.result.annualSavings, 0)
  const cost = full.reduce((s, x) => s + x.result.totalCost, 0)
  const partial = full.length < roofs.length ? `from ${full.length} of ${roofs.length} roofs` : undefined
  const shown = full.find((x) => x.roof.id === picked) ?? full[0]
  const metric = METRICS.find((m) => m.id === metricId)!
  const rows = full
    .map(({ roof, result }) => ({ id: roof.id, label: roof.label, raw: metric.value(result) }))
    .sort((a, b) => (metricId === 'payback' ? a.raw - b.raw || 0 : b.raw - a.raw))
    .map((x) => ({ id: x.id, label: x.label, value: Number.isFinite(x.raw) ? x.raw : 0, text: metric.text(x.raw) }))

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
        <StatTile label="Water per year" value={`${num(water)} L`} icon={Droplets} note={`from ${roofs.length} ${roofs.length === 1 ? 'roof' : 'roofs'}`} />
        <StatTile label="Savings per year" value={full.length ? inr(savings) : '—'} icon={IndianRupee} note={partial} />
        <StatTile label="Cost to build" value={full.length ? inr(cost) : '—'} icon={Hammer} note={partial} />
        <StatTile label="Overall payback" value={paybackText(savings > 0 ? cost / savings : Infinity)} icon={Timer} note={partial ?? 'total cost ÷ yearly savings'} />
      </div>

      {shown && (
        <div className="grid items-start gap-5 grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <Card title="Harvest and demand by month" action={full.length > 1 && (
            <select aria-label="Roof shown in the chart" className={`${inputClass} !w-auto max-w-[14rem]`} value={shown.roof.id} onChange={(e) => setPicked(e.target.value)}>
              {full.map(({ roof }) => <option key={roof.id} value={roof.id}>{roof.label}</option>)}
            </select>
          )}>
            {full.length === 1 && <p className="-mt-2 mb-3 text-sm text-slate-600">{shown.roof.label}</p>}
            <MonthlyChart result={shown.result} />
          </Card>
          <Card title="Compare roofs">
            {full.length < 2 ? <p className="text-sm text-slate-600">Save a second roof with full details to compare them here.</p> : (
              <>
                <Segmented label="Compare by" options={METRICS} value={metricId} onChange={setMetricId} />
                <p className="mb-4 mt-3 text-sm text-slate-600">{metric.note}</p>
                <BarList rows={rows} label={`Roofs by ${metric.label.toLowerCase()}`} />
              </>
            )}
          </Card>
        </div>
      )}

      <Card title="Saved roofs"><RoofList roofs={roofs} onRename={onRename} onDelete={onDelete} /></Card>
    </div>
  )
}
