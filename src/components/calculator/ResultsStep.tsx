import { Check, Droplets, IndianRupee, Printer, Save, Timer, Truck, Wrench } from 'lucide-react'
import { inr, num, paybackText, qty } from '../../utils/format'
import Card from '../Card'
import MonthlyChart from '../charts/MonthlyChart'
import Ring from '../Ring'
import { Button, ButtonLink } from '../ui/Button'
import { Field, inputClass } from '../ui/Field'
import StatTile from '../ui/StatTile'
import type { Calc } from './useCalculator'

/** The browser uses the page title as the PDF's file name. */
function printReport(label: string) {
  const old = document.title
  document.title = `RainReserve report - ${label}`
  window.addEventListener('afterprint', () => { document.title = old }, { once: true })
  window.print()
}

export default function ResultsStep({ calc }: { calc: Calc }) {
  const { result: r, rain, saveState } = calc
  const specs: [string, string][] = [
    ['First-flush volume', `${num(r.firstFlushLiters)} L`],
    ['Downpipe', r.downpipe],
    ['Storage tank', r.storageTankLiters ? `${num(r.storageTankLiters)} L` : 'Not needed'],
    ['Recharge pit', r.pit.volumeM3 ? `${r.pit.sideM} × ${r.pit.sideM} × ${r.pit.depthM} m` : 'Not needed'],
  ]
  return (
    <div className="space-y-5">
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Card className="flex items-center gap-5">
          <Ring value={r.demandMetPct} />
          <div><div className="font-bold">of your yearly water</div><div className="mt-1 text-sm text-slate-600">Your household needs {num(r.annualDemand)} L a year.</div></div>
        </Card>
        <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2">
          <StatTile label="Rain you can harvest" value={`${num(r.annualHarvestable)} L`} icon={Droplets} note="per year" />
          <StatTile label="Water tankers" value={r.tankersSaved.toFixed(1)} icon={Truck} note="6,000 L each, per year" />
          <StatTile label="Savings" value={inr(r.annualSavings)} icon={IndianRupee} note="per year" />
          <StatTile label="Payback" value={paybackText(r.paybackYears)} icon={Timer} note={`on ${inr(r.totalCost)} to build`} />
        </div>
      </div>

      <Card title="Harvest and demand by month"><MonthlyChart result={r} /></Card>

      <Card title="System sizes and cost" icon={Wrench}>
        <dl className="mb-5 grid grid-cols-2 gap-3 text-sm lg:grid-cols-4">
          {specs.map(([k, v]) => <div key={k} className="rounded-xl bg-slate-50 p-3"><dt className="text-xs text-slate-600">{k}</dt><dd className="mt-0.5 font-bold">{v}</dd></div>)}
        </dl>
        <div>
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-200 text-left text-slate-600"><th className="py-2 font-medium">Item</th><th className="font-medium">Quantity</th><th className="hidden text-right font-medium sm:table-cell">Rate</th><th className="text-right font-medium">Amount</th></tr></thead>
            <tbody className="tabular-nums">
              {r.boq.map((b) => <tr key={b.item} className="border-b border-slate-100"><td className="py-2.5 pr-2">{b.item}</td><td className="whitespace-nowrap">{qty(b.qty)} {b.unit}</td><td className="hidden text-right sm:table-cell">{inr(b.rate)}</td><td className="pl-2 text-right">{inr(b.amount)}</td></tr>)}
              <tr className="text-base font-bold"><td className="py-3">Estimated total</td><td /><td className="hidden sm:table-cell" /><td className="pl-2 text-right">{inr(r.totalCost)}</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500">Rates are indicative, so get local quotes before building. Peak flow is {num(r.peakFlowLpm)} L/min at {rain.peakIntensityMmHr} mm/hr.</p>
      </Card>

      <Card title="Keep this estimate">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[14rem] flex-1"><Field label="Roof name" id="roof-name"><input id="roof-name" className={inputClass} maxLength={60} value={calc.name} onChange={(e) => calc.setName(e.target.value)} /></Field></div>
          <Button variant="primary" onClick={calc.save}><Save className="h-4 w-4" aria-hidden />{calc.isUpdate ? 'Update saved roof' : 'Save to dashboard'}</Button>
          <Button onClick={() => printReport(calc.label)}><Printer className="h-4 w-4" aria-hidden />Save as PDF or print</Button>
        </div>
        <div aria-live="polite" className="mt-3 text-sm">
          {saveState === 'saved' && <p className="flex flex-wrap items-center gap-2 text-brand-800"><Check className="h-4 w-4" aria-hidden />Saved in this browser.<ButtonLink to="/dashboard" variant="ghost" size="sm">Open dashboard</ButtonLink></p>}
          {saveState === 'failed' && <p className="text-red-700">This roof could not be saved because browser storage is full or turned off.</p>}
          {saveState === 'idle' && <p className="text-slate-500">Saved roofs stay in this browser. The location is rounded to about 1 km.</p>}
        </div>
      </Card>
    </div>
  )
}
