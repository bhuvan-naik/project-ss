import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { CITIES } from '../../data/cities'
import { num } from '../../utils/format'
import { MapPicker } from '../MapView'
import { Button } from '../ui/Button'
import { Field, inputClass } from '../ui/Field'
import type { Calc } from './useCalculator'

const parse = (text: string, limit: number) => {
  const n = Number(text)
  return text.trim() !== '' && Number.isFinite(n) && Math.abs(n) <= limit ? n : null
}

export default function LocationStep({ calc }: { calc: Calc }) {
  const { pos, setPos, rain, loading, retryRain, city, result } = calc
  const [lat, setLat] = useState('')
  const [lng, setLng] = useState('')
  const [bad, setBad] = useState(false)
  useEffect(() => { setLat(pos[0].toFixed(4)); setLng(pos[1].toFixed(4)); setBad(false) }, [pos])

  const listed = CITIES.find((c) => c.lat === pos[0] && c.lng === pos[1])
  const apply = () => {
    const la = parse(lat, 90), ln = parse(lng, 180)
    if (la === null || ln === null) setBad(true)
    else setPos([la, ln])
  }

  return (
    <div className="space-y-4">
      <Field label="City" id="city">
        <select id="city" className={inputClass} value={listed?.id ?? ''} onChange={(e) => { const c = CITIES.find((x) => x.id === e.target.value); if (c) { setPos([c.lat, c.lng]); calc.setPoly([]) } }}>
          {!listed && <option value="">Custom location near {city}</option>}
          {CITIES.map((c) => <option key={c.id} value={c.id}>{c.name}, {c.state}</option>)}
        </select>
      </Field>
      <div>
        <MapPicker center={pos} drawing={false} polygon={calc.poly} onPick={setPos} onVertex={() => {}} />
        <p className="mt-2 text-xs text-slate-500">Click the map to move the pin to your roof.</p>
      </div>
      <form className="grid grid-cols-[1fr_1fr_auto] items-end gap-3" noValidate onSubmit={(e) => { e.preventDefault(); apply() }}>
        <Field label="Latitude" id="lat"><input id="lat" inputMode="text" aria-invalid={bad} className={`${inputClass} tabular-nums`} value={lat} onChange={(e) => setLat(e.target.value)} /></Field>
        <Field label="Longitude" id="lng"><input id="lng" inputMode="text" aria-invalid={bad} className={`${inputClass} tabular-nums`} value={lng} onChange={(e) => setLng(e.target.value)} /></Field>
        <Button type="submit">Set</Button>
      </form>
      {bad && <p role="alert" className="text-sm text-red-700">Enter a latitude from -90 to 90 and a longitude from -180 to 180.</p>}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-water-50 px-4 py-3 text-sm" aria-live="polite">
        <span><strong>{num(result.annualRainfallMm)} mm of rain a year.</strong> <span className="text-slate-600">{rain.label}</span></span>
        {loading ? <span className="flex items-center gap-1.5 text-slate-600"><Loader2 className="h-4 w-4 animate-spin" aria-hidden />Checking recent rainfall…</span>
          : rain.source === 'fallback' && <button type="button" onClick={retryRain} className="font-semibold text-brand-800 underline underline-offset-2">Try recent rainfall again</button>}
      </div>
    </div>
  )
}
