import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import Card from '../components/Card'
import RoofScene from '../components/RoofScene'
import HouseholdStep from '../components/calculator/HouseholdStep'
import LocationStep from '../components/calculator/LocationStep'
import Report from '../components/calculator/Report'
import ResultsStep from '../components/calculator/ResultsStep'
import RoofStep from '../components/calculator/RoofStep'
import { useCalculator } from '../components/calculator/useCalculator'
import { Button } from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import { num } from '../utils/format'

const STEPS = [
  { name: 'Location', title: 'Where is the roof?' },
  { name: 'Roof', title: 'What is the roof like?' },
  { name: 'Household', title: 'Who will use the water?' },
  { name: 'Results', title: 'Your results' },
]
const LAST = STEPS.length - 1

export default function Calculator() {
  const [params] = useSearchParams()
  const editId = params.get('edit')
  return <Wizard key={editId ?? 'new'} editId={editId} />
}

function Wizard({ editId }: { editId: string | null }) {
  const calc = useCalculator(editId)
  const { result: r } = calc
  const [step, setStep] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const shownStep = useRef(0)

  useEffect(() => {
    if (shownStep.current === step) return
    shownStep.current = step
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [step])

  // Steps after Roof need a roof area.
  const blocked = (i: number) => i > 1 && calc.area <= 0

  return (
    <>
      <div className="print:hidden">
        <PageHeader title="Feasibility calculator">Answer three short steps to size a system for your roof and see what it saves.</PageHeader>
        {calc.missing && <p role="status" className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">That saved roof isn’t in this browser, so this is a new estimate.</p>}

        <nav aria-label="Calculator steps" className="my-6">
          <ol className="grid grid-cols-4 gap-2">
            {STEPS.map((s, i) => (
              <li key={s.name}>
                <button type="button" onClick={() => setStep(i)} disabled={blocked(i)} aria-current={i === step ? 'step' : undefined}
                  className="w-full rounded text-left disabled:cursor-not-allowed disabled:opacity-50">
                  <span className={`block h-1.5 rounded-full transition-colors ${i <= step ? 'bg-brand-700' : 'bg-slate-200'}`} />
                  <span className={`mt-2 flex items-center gap-1 text-xs sm:text-sm ${i === step ? 'font-bold text-slate-900' : 'font-medium text-slate-600'}`}>
                    {s.name}{i < step && <Check className="h-3.5 w-3.5 text-brand-700" aria-label="done" />}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <h2 ref={heading} tabIndex={-1} className="mb-4 text-xl font-bold outline-none">{STEPS[step].title}</h2>
        {step === LAST ? <ResultsStep calc={calc} /> : (
          <div className="grid items-start gap-6 grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <Card>
              {step === 0 && <LocationStep calc={calc} />}
              {step === 1 && <RoofStep calc={calc} />}
              {step === 2 && <HouseholdStep calc={calc} />}
            </Card>
            <aside className="hidden overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card lg:sticky lg:top-24 lg:block" aria-label="Preview">
              <RoofScene areaSqm={calc.area} annualRainMm={r.annualRainfallMm} tankPct={r.demandMetPct} />
              <p className="p-5 text-sm text-slate-600">The tank shows how much of your household’s yearly water this roof could supply.</p>
            </aside>
          </div>
        )}

        <div className="sticky bottom-0 z-10 -mx-4 mt-6 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0"><div className="font-bold leading-tight sm:text-xl">{num(r.annualHarvestable)} L</div><div className="text-xs text-slate-600">per year, {Math.round(r.demandMetPct)}% of demand</div></div>
            <div className="flex gap-2">
              {step > 0 && <Button onClick={() => setStep(step - 1)}><ArrowLeft className="h-4 w-4" aria-hidden />Back</Button>}
              {step < LAST && <Button variant="primary" disabled={blocked(step + 1)} onClick={() => setStep(step + 1)}>{step === LAST - 1 ? 'See results' : 'Next'}<ArrowRight className="h-4 w-4" aria-hidden /></Button>}
            </div>
          </div>
        </div>
      </div>
      <Report calc={calc} />
    </>
  )
}
