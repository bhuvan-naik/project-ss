import { Field, NumberInput } from '../ui/Field'
import { GOALS, GOAL_LABEL } from './options'
import type { Calc } from './useCalculator'

export default function HouseholdStep({ calc }: { calc: Calc }) {
  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="members" className="mb-2 flex justify-between text-sm font-semibold"><span>People in the household</span><span className="tabular-nums text-brand-800">{calc.members}</span></label>
        <input id="members" type="range" min={1} max={20} value={calc.members} onChange={(e) => calc.setMembers(Number(e.target.value))} className="w-full accent-brand-700" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Water use (litres per person per day)" id="pc" hint="135 is the usual planning figure for Indian cities."><NumberInput id="pc" value={calc.perCapita} onChange={calc.setPerCapita} /></Field>
        <Field label="Water price (₹ per 1,000 L)" id="rate" hint="Use your tanker or water-bill rate."><NumberInput id="rate" value={calc.rate} onChange={calc.setRate} /></Field>
      </div>
      <div role="group" aria-labelledby="goal-label">
        <h3 id="goal-label" className="mb-2 text-sm font-semibold">What should the system do?</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {GOALS.map((g) => {
            const on = calc.goal === g.id
            return (
              <button key={g.id} type="button" onClick={() => calc.setGoal(g.id)} aria-pressed={on}
                className={`rounded-xl border p-4 text-left transition ${on ? 'border-brand-700 bg-brand-50 ring-1 ring-brand-700' : 'border-slate-200 hover:border-slate-400'}`}>
                <g.icon className="mb-2 h-6 w-6 text-brand-700" aria-hidden />
                <div className="text-sm font-semibold">{GOAL_LABEL[g.id]}</div>
                <div className="mt-1 text-xs text-slate-600">{g.about}</div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
