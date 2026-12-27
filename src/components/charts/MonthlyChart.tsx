import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { MONTHS, type CalcResult } from '../../utils/rwhCalculator'
import { num } from '../../utils/format'
import { DEMAND, HARVEST } from './colors'
import { axisTicks } from './scale'

export default function MonthlyChart({ result }: { result: CalcResult }) {
  const data = MONTHS.map((month, i) => ({ month, supply: Math.round(result.monthlySupply[i]), demand: Math.round(result.monthlyDemand[i]) }))
  const ticks = axisTicks(Math.max(...data.map((d) => Math.max(d.supply, d.demand))))
  return (
    <div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ left: -4, right: 8, top: 8 }} accessibilityLayer>
            <CartesianGrid stroke="#E2E8F0" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={{ stroke: '#CBD5E1' }} tick={{ fill: '#475569', fontSize: 12 }} />
            <YAxis ticks={ticks} domain={[0, ticks[4]]} tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 12 }} tickFormatter={(v: number) => (v >= 1000 ? `${+(v / 1000).toFixed(1)}k` : String(v))} />
            <Tooltip cursor={{ fill: '#F1F5F9' }} formatter={(v: number) => `${num(v)} L`} itemStyle={{ color: '#0F172A' }} contentStyle={{ borderRadius: 12, borderColor: '#E2E8F0', fontSize: 13 }} />
            <Legend formatter={(v: string) => <span className="text-sm text-slate-700">{v}</span>} />
            <Bar dataKey="supply" name="Rain you can harvest" fill={HARVEST} radius={[4, 4, 0, 0]} maxBarSize={24} isAnimationActive={false} />
            <Line dataKey="demand" name="Household demand" stroke={DEMAND} strokeWidth={2} dot={false} legendType="plainline" isAnimationActive={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-semibold text-brand-800">Show as a table</summary>
        <table className="mt-2 w-full tabular-nums">
          <thead><tr className="border-b border-slate-200 text-left text-slate-600"><th className="py-1.5 font-medium">Month</th><th className="text-right font-medium">Harvest (L)</th><th className="text-right font-medium">Demand (L)</th></tr></thead>
          <tbody>{data.map((d) => <tr key={d.month} className="border-b border-slate-100"><td className="py-1.5">{d.month}</td><td className="text-right">{num(d.supply)}</td><td className="text-right">{num(d.demand)}</td></tr>)}</tbody>
        </table>
      </details>
    </div>
  )
}
