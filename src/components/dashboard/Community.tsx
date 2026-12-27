import { useMemo, useState } from 'react'
import { Droplets, Home as HomeIcon, MapPin, Truck } from 'lucide-react'
import { buildSeeds } from '../../data/seed'
import { num } from '../../utils/format'
import { TANKER_LITERS } from '../../utils/rwhCalculator'
import type { Assessment } from '../../utils/storage'
import Card from '../Card'
import BarList, { type BarRow } from '../charts/BarList'
import { PinsMap, type Pin } from '../MapView'
import StatTile from '../ui/StatTile'

const SEEDS = buildSeeds()

function groupBy(list: Assessment[], key: (a: Assessment) => string, amount: (a: Assessment) => number, text: (v: number) => string): BarRow[] {
  const sums = new Map<string, number>()
  list.forEach((a) => sums.set(key(a), (sums.get(key(a)) ?? 0) + amount(a)))
  return [...sums].map(([label, value]) => ({ id: label, label, value, text: text(value) })).sort((a, b) => b.value - a.value)
}

export default function Community({ roofs }: { roofs: Assessment[] }) {
  const [examples, setExamples] = useState(true)
  const all = useMemo(() => (examples ? [...SEEDS, ...roofs] : roofs), [examples, roofs])
  const pins: Pin[] = useMemo(() => all.map((a) => ({
    id: a.id, lat: a.lat, lng: a.lng, title: a.label, example: !!a.seeded,
    lines: [`${a.city}${a.seeded ? ' (example)' : ''}`, `Roof: ${num(a.roofAreaSqm)} sq m`, `Harvest: ${num(a.annualLiters)} L per year`],
  })), [all])
  const total = all.reduce((s, a) => s + a.annualLiters, 0)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-sm text-slate-600">{examples ? `Includes ${SEEDS.length} built-in example roofs and ${roofs.length} saved in this browser.` : `Showing only the ${roofs.length} saved in this browser.`}</p>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold"><input type="checkbox" className="h-4 w-4 accent-brand-700" checked={examples} onChange={(e) => setExamples(e.target.checked)} />Show example roofs</label>
      </div>
      <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
        <StatTile label="Harvest per year" value={`${num(total)} L`} icon={Droplets} />
        <StatTile label="Water tankers" value={num(total / TANKER_LITERS)} icon={Truck} note="6,000 L each, per year" />
        <StatTile label="Roofs" value={String(all.length)} icon={HomeIcon} />
        <StatTile label="Cities" value={String(new Set(all.map((a) => a.city)).size)} icon={MapPin} />
      </div>
      <div className="grid items-start gap-5 grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card title="Where the roofs are">
          <PinsMap pins={pins} />
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
            <span className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded-full bg-brand-700" />Saved in this browser</span>
            <span className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded-full border-[3px] border-brand-700 bg-white" />Example roof</span>
          </div>
        </Card>
        <div className="space-y-5">
          {all.length === 0 ? <Card title="Nothing to chart yet"><p className="text-sm text-slate-600">Save a roof from the calculator, or turn the example roofs back on.</p></Card> : (
            <>
              <Card title="Harvest by city"><BarList label="Harvest by city" rows={groupBy(all, (a) => a.city, (a) => a.annualLiters, (v) => `${num(v)} L`)} /></Card>
              <Card title="Roofs by goal"><BarList label="Roofs by goal" rows={groupBy(all, (a) => a.goal, () => 1, String)} /></Card>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
