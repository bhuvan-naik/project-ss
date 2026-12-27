import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Droplets, Home as HomeIcon, Landmark, Truck, Waves } from 'lucide-react'
import Card from '../components/Card'
import RoofScene from '../components/RoofScene'
import { ButtonLink } from '../components/ui/Button'
import { inputClass } from '../components/ui/Field'
import StatTile from '../components/ui/StatTile'
import { CITIES } from '../data/cities'
import { buildSeeds } from '../data/seed'
import { calculate, TANKER_LITERS } from '../utils/rwhCalculator'
import { getSaved } from '../utils/storage'
import { inr, num } from '../utils/format'

const HOW = [
  { title: 'Place your roof', text: 'Pick your city or drop a pin. Rainfall comes from ten years of weather records.' },
  { title: 'Describe it', text: 'Enter the area or trace the roof on a map, then add the material and your household.' },
  { title: 'Get your plan', text: 'See the tank or pit size, an itemised cost, yearly savings and a report you can print.' },
]
const RATE = 150

function useCountUp(target: number, ms = 1200) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(target); return }
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start) / ms))
      setV(target * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, ms])
  return v
}

function Impact() {
  const [{ total, roofs, saved }] = useState(() => {
    const seeds = buildSeeds(), mine = getSaved()
    return { total: [...seeds, ...mine].reduce((s, a) => s + a.annualLiters, 0), roofs: seeds.length + mine.length, saved: mine.length }
  })
  const litres = useCountUp(total)
  return (
    <section aria-labelledby="impact" className="mt-16">
      <h2 id="impact" className="text-title">What a few roofs can do</h2>
      <p className="mb-5 mt-2 text-slate-600">{roofs - saved} example roofs across eight cities{saved > 0 && `, plus ${saved} saved in this browser`}.</p>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Harvest per year" value={`${num(litres)} L`} icon={Droplets} />
        <StatTile label="Water tankers replaced" value={num(litres / TANKER_LITERS)} icon={Truck} note="6,000 L each, per year" />
        <StatTile label="Roofs" value={String(roofs)} icon={HomeIcon} />
      </div>
    </section>
  )
}

export default function Home() {
  const [cityId, setCityId] = useState('bengaluru')
  const [area, setArea] = useState(150)
  const city = CITIES.find((c) => c.id === cityId)!
  const preview = useMemo(() => calculate({
    roofAreaSqm: area, monthlyRainfallMm: city.monthlyMm, material: 'rcc', members: 4, dailyDemandPerCapita: 135,
    goal: 'storage', peakIntensityMmHr: city.peakMmHr, ratePer1000L: RATE,
  }), [area, city])

  return (
    <>
      <section className="grid items-center gap-10 py-6 grid-cols-1 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:py-12">
        <div>
          <h1 className="text-display text-balance">Turn your rooftop into a water reserve</h1>
          <p className="mt-5 max-w-lg text-lg text-slate-600">Check how much rain your roof can catch, size the tank or recharge pit, and see what it costs and when it pays back.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/calculator" size="lg">Calculate my roof<ArrowRight className="h-5 w-5" aria-hidden /></ButtonLink>
            <ButtonLink to="/awareness" variant="secondary" size="lg">How a system works</ButtonLink>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-lift">
          <RoofScene areaSqm={area} annualRainMm={preview.annualRainfallMm} tankPct={preview.demandMetPct} />
          <div className="p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="hc" className="mb-1.5 block text-sm font-semibold">City</label>
                <select id="hc" value={cityId} onChange={(e) => setCityId(e.target.value)} className={inputClass}>{CITIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
              </div>
              <div>
                <label htmlFor="ha" className="mb-1.5 flex justify-between text-sm font-semibold"><span>Roof area</span><span className="tabular-nums text-brand-800">{area} sq m</span></label>
                <input id="ha" type="range" min={30} max={600} step={10} value={area} onChange={(e) => setArea(Number(e.target.value))} className="mt-3 w-full accent-brand-700" />
              </div>
            </div>
            <div className="mt-5 text-4xl font-extrabold tracking-tight">{num(preview.annualHarvestable)} L <span className="text-base font-medium tracking-normal text-slate-600">a year</span></div>
            <p className="mt-1.5 text-sm text-slate-600">Covers {Math.round(preview.demandMetPct)}% of a 4-person household’s water and saves about {inr(preview.annualSavings)} a year at ₹{RATE} per 1,000 L.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="how" className="mt-12">
        <h2 id="how" className="text-title">From roof to plan in three steps</h2>
        <ol className="mt-6 grid gap-8 md:grid-cols-3">
          {HOW.map((s, i) => (
            <li key={s.title} className="border-t-2 border-brand-700 pt-4">
              <h3 className="text-lg font-bold">{i + 1}. {s.title}</h3>
              <p className="mt-1.5 text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Impact />

      <section className="mt-12 grid gap-5 md:grid-cols-2">
        <Card title="Is it required in your city?" icon={Landmark}><p className="text-slate-600">See which cities require rainwater harvesting, the plot sizes that trigger it and the rebates on offer.</p><Link to="/policies" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-800 hover:underline">Browse policies<ArrowRight className="h-4 w-4" aria-hidden /></Link></Card>
        <Card title="Keep the system working" icon={Waves}><p className="text-slate-600">Follow the water from roof to ground, and tick off a maintenance checklist for each season.</p><Link to="/awareness" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-800 hover:underline">Open the awareness hub<ArrowRight className="h-4 w-4" aria-hidden /></Link></Card>
      </section>

      <section className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-brand-900 px-6 py-10 text-white sm:px-10">
        <div><h2 className="text-title">How much could your roof catch?</h2><p className="mt-2 text-brand-100">It’s free, and your details stay in your browser.</p></div>
        <ButtonLink to="/calculator" size="lg" variant="secondary" className="!border-white">Calculate my roof<ArrowRight className="h-5 w-5" aria-hidden /></ButtonLink>
      </section>
    </>
  )
}
