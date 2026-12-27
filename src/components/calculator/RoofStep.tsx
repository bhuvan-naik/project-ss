import { useState } from 'react'
import { PenLine, Undo2 } from 'lucide-react'
import { SQFT_PER_SQM } from '../../utils/geo'
import { ROOF_MATERIALS } from '../../utils/rwhCalculator'
import { MapPicker } from '../MapView'
import { Button } from '../ui/Button'
import { NumberInput, Segmented } from '../ui/Field'
import { MATERIAL_ICON } from './options'
import type { Calc } from './useCalculator'

const UNITS = [{ id: 'sqm', label: 'sq m' }, { id: 'sqft', label: 'sq ft' }] as const

export default function RoofStep({ calc }: { calc: Calc }) {
  const { area, setArea, unit, setUnit, material, setMaterial, poly, setPoly } = calc
  const [drawing, setDrawing] = useState(false)
  const factor = unit === 'sqm' ? 1 : SQFT_PER_SQM

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="area" className="mb-1.5 block text-sm font-semibold">Roof area</label>
        <div className="flex items-center gap-3">
          <div className="flex-1"><NumberInput id="area" min={1} value={Math.round(area * factor * 10) / 10} onChange={(v) => setArea(v / factor)} /></div>
          <Segmented label="Area unit" options={UNITS} value={unit} onChange={setUnit} />
        </div>
        {area <= 0 && <p role="alert" className="mt-1.5 text-sm text-red-700">Enter a roof area above 0 to continue.</p>}
      </div>
      <div>
        <h3 className="text-sm font-semibold">Not sure of the area? Trace it on the map</h3>
        <p className="mb-3 mt-1 text-sm text-slate-600">{drawing ? 'Click each corner of your roof. The area updates from the third corner.' : 'Choose Draw roof outline, then click each corner of your roof.'}</p>
        <MapPicker center={calc.pos} drawing={drawing} polygon={poly} onPick={calc.setPos} onVertex={(p) => setPoly((v) => [...v, p])} />
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" variant={drawing ? 'primary' : 'secondary'} onClick={() => setDrawing((v) => !v)}><PenLine className="h-4 w-4" aria-hidden />{drawing ? 'Finish drawing' : 'Draw roof outline'}</Button>
          <Button size="sm" disabled={!poly.length} onClick={() => setPoly((v) => v.slice(0, -1))}><Undo2 className="h-4 w-4" aria-hidden />Undo point</Button>
          <Button size="sm" variant="ghost" disabled={!poly.length} onClick={() => { setPoly([]); setDrawing(false) }}>Clear</Button>
        </div>
      </div>
      <div role="group" aria-labelledby="mat-label">
        <h3 id="mat-label" className="mb-2 text-sm font-semibold">Roof material</h3>
        <div className="grid grid-cols-2 gap-3">
          {ROOF_MATERIALS.map((m) => {
            const Icon = MATERIAL_ICON[m.id], on = material === m.id
            return (
              <button key={m.id} type="button" onClick={() => setMaterial(m.id)} aria-pressed={on}
                className={`rounded-xl border p-3 text-left transition ${on ? 'border-brand-700 bg-brand-50 ring-1 ring-brand-700' : 'border-slate-200 hover:border-slate-400'}`}>
                <Icon className="mb-1.5 h-5 w-5 text-brand-700" aria-hidden />
                <div className="text-sm font-semibold">{m.label}</div>
                <div className="text-xs text-slate-600">Captures {Math.round(m.coeff * 100)}% of rain</div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
