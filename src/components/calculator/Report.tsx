import { SQFT_PER_SQM } from '../../utils/geo'
import { inr, num, paybackText, qty } from '../../utils/format'
import { MONTHS, ROOF_MATERIALS, type CalcResult } from '../../utils/rwhCalculator'
import { DEMAND, HARVEST } from '../charts/colors'
import { axisTicks } from '../charts/scale'
import { GOAL_LABEL } from './options'
import type { Calc } from './useCalculator'

/** Plain SVG: Recharts measures its container, which has no size while the report is hidden. */
function MonthlySvg({ r }: { r: CalcResult }) {
  const W = 680, H = 200, L = 52, B = 22, T = 8
  const ticks = axisTicks(Math.max(...r.monthlySupply, ...r.monthlyDemand)), max = ticks[4]
  const y = (v: number) => T + (H - T - B) * (1 - v / max)
  const band = (W - L) / 12
  const x = (i: number) => L + band * (i + 0.5)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Monthly harvest and household demand in litres">
      {ticks.map((v, i) => {
        return <g key={v}><line x1={L} x2={W} y1={y(v)} y2={y(v)} stroke={i ? '#E2E8F0' : '#94A3B8'} /><text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#475569">{num(v)}</text></g>
      })}
      {r.monthlySupply.map((v, i) => <rect key={i} x={x(i) - 11} width={22} y={y(v)} height={y(0) - y(v)} fill={HARVEST} />)}
      <polyline points={r.monthlyDemand.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={DEMAND} strokeWidth="2" strokeLinejoin="round" />
      {MONTHS.map((m, i) => <text key={m} x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="#475569">{m}</text>)}
    </svg>
  )
}

const H2 = ({ children }: { children: string }) => <h2 className="mb-2 border-b border-slate-300 pb-1 text-sm font-bold text-brand-900">{children}</h2>

function Pairs({ rows }: { rows: [string, string][] }) {
  return <dl className="text-xs">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-slate-100 py-1"><dt className="text-slate-600">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}</dl>
}

export default function Report({ calc }: { calc: Calc }) {
  const { result: r, pos, area } = calc
  const material = ROOF_MATERIALS.find((m) => m.id === calc.material)!
  const headline: [string, string][] = [
    ['Harvest per year', `${num(r.annualHarvestable)} L`], ['Demand met', `${Math.round(r.demandMetPct)}%`],
    ['Cost to build', inr(r.totalCost)], ['Payback', paybackText(r.paybackYears)],
  ]
  return (
    <article className="report hidden text-slate-900 print:block">
      <header className="flex items-end justify-between gap-6 rounded-lg bg-brand-800 px-5 py-4 text-white">
        <div className="min-w-0"><div className="text-xs">RainReserve · Rainwater harvesting feasibility report</div><h1 className="mt-1 break-words text-2xl font-extrabold">{calc.label}</h1></div>
        <div className="shrink-0 text-right text-xs">{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}<br />Near {calc.city}</div>
      </header>

      <dl className="mt-4 grid grid-cols-4 gap-3">
        {headline.map(([k, v]) => <div key={k} className="rounded-lg bg-brand-50 p-3"><dt className="text-xs text-slate-600">{k}</dt><dd className="mt-0.5 text-lg font-bold">{v}</dd></div>)}
      </dl>

      <div className="mt-5 grid grid-cols-2 gap-6">
        <section><H2>Your inputs</H2><Pairs rows={[
          ['Location', `${pos[0].toFixed(4)}, ${pos[1].toFixed(4)}`],
          ['Roof area', `${num(area)} sq m (${num(area * SQFT_PER_SQM)} sq ft)`],
          ['Roof material', `${material.label}, runoff ${material.coeff}`],
          ['Household', `${calc.members} people, ${num(calc.perCapita)} L each a day`],
          ['Goal', GOAL_LABEL[calc.goal]],
          ['Water price', `${inr(calc.rate)} per 1,000 L`],
        ]} /></section>
        <section><H2>Recommended system</H2><Pairs rows={[
          ['Storage tank', r.storageTankLiters ? `${num(r.storageTankLiters)} L` : 'Not needed'],
          ['Recharge pit', r.pit.volumeM3 ? `${r.pit.sideM} × ${r.pit.sideM} × ${r.pit.depthM} m` : 'Not needed'],
          ['First-flush volume', `${num(r.firstFlushLiters)} L`],
          ['Downpipe', `${r.downpipe}, ${num(r.peakFlowLpm)} L/min peak`],
          ['Tankers replaced', `${r.tankersSaved.toFixed(1)} a year (6,000 L each)`],
          ['Savings', `${inr(r.annualSavings)} a year`],
        ]} /></section>
      </div>

      <section className="mt-5 break-inside-avoid">
        <H2>Harvest and demand by month (litres)</H2>
        <MonthlySvg r={r} />
        <div className="mt-1 flex gap-5 text-xs text-slate-700">
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5" style={{ background: HARVEST }} />Rain you can harvest</span>
          <span className="flex items-center gap-1.5"><span className="h-0.5 w-4" style={{ background: DEMAND }} />Household demand</span>
        </div>
      </section>

      <section className="mt-5 break-inside-avoid">
        <H2>Estimated cost</H2>
        <table className="w-full text-xs tabular-nums">
          <thead><tr className="text-left text-slate-600"><th className="py-1 font-medium">Item</th><th className="font-medium">Quantity</th><th className="text-right font-medium">Rate</th><th className="text-right font-medium">Amount</th></tr></thead>
          <tbody>
            {r.boq.map((b) => <tr key={b.item} className="border-t border-slate-100"><td className="py-1">{b.item}</td><td>{qty(b.qty)} {b.unit}</td><td className="text-right">{inr(b.rate)}</td><td className="text-right">{inr(b.amount)}</td></tr>)}
            <tr className="border-t border-slate-400 text-sm font-bold"><td className="py-1.5" colSpan={3}>Estimated total</td><td className="text-right">{inr(r.totalCost)}</td></tr>
          </tbody>
        </table>
      </section>

      <p className="mt-4 text-[10px] leading-snug text-slate-600">Rainfall: {calc.rain.label}, {num(r.annualRainfallMm)} mm a year. Indicative estimate for academic and planning use. Confirm the design and costs with a licensed engineer and the local water authority.</p>
    </article>
  )
}
