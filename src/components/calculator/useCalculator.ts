import { useEffect, useMemo, useState } from 'react'
import { CITIES } from '../../data/cities'
import { toCalcInput } from '../../utils/assessment'
import { polygonAreaSqm, type LL } from '../../utils/geo'
import { fallbackFor, fetchRainfall, nearestCity, type RainfallData } from '../../utils/rainfall'
import { calculate, type Goal, type RoofMaterial } from '../../utils/rwhCalculator'
import { addSaved, getSaved, updateSaved, type Assessment, type AssessmentDetails } from '../../utils/storage'
import { GOAL_LABEL } from './options'

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
const round2 = (v: number) => Math.round(v * 100) / 100

export function useCalculator(editId: string | null) {
  const [editing] = useState<Assessment | undefined>(() => (editId ? getSaved().find((a) => a.id === editId) : undefined))
  const d = editing?.details
  const [startPos] = useState<LL>(() => (editing ? [editing.lat, editing.lng] : [CITIES[0].lat, CITIES[0].lng]))

  const [pos, setPos] = useState<LL>(startPos)
  const [rain, setRain] = useState<RainfallData>(() => d?.rain ?? fallbackFor(startPos[0], startPos[1]))
  const [loading, setLoading] = useState(false)
  const [poly, setPoly] = useState<LL[]>([])
  const [area, setArea] = useState(editing?.roofAreaSqm ?? 120)
  const [unit, setUnit] = useState<'sqm' | 'sqft'>('sqm')
  const [material, setMaterial] = useState<RoofMaterial>(d?.material ?? 'rcc')
  const [members, setMembers] = useState(d?.members ?? 4)
  const [perCapita, setPerCapita] = useState(d?.perCapita ?? 135)
  const [goal, setGoal] = useState<Goal>(d?.goal ?? 'hybrid')
  const [rate, setRate] = useState(d?.ratePer1000L ?? 150)
  const [name, setName] = useState(() => editing?.label ?? `My roof ${getSaved().length + 1}`)
  const [savedId, setSavedId] = useState<string | null>(editing?.id ?? null)
  const [savedKey, setSavedKey] = useState<string | null>(null)
  const [failedKey, setFailedKey] = useState<string | null>(null)

  useEffect(() => {
    // A reopened roof keeps its saved rainfall until setPos supplies a new position array.
    if (d && pos === startPos) return
    setRain(fallbackFor(pos[0], pos[1]))
    setLoading(true)
    const ctrl = new AbortController()
    const t = setTimeout(() => {
      fetchRainfall(pos[0], pos[1], ctrl.signal)
        .then((r) => { if (!ctrl.signal.aborted) setRain(r) })
        .catch(() => { /* keep built-in dataset */ })
        .finally(() => { if (!ctrl.signal.aborted) setLoading(false) })
    }, 350)
    return () => { clearTimeout(t); ctrl.abort() }
  }, [pos, startPos, d])

  useEffect(() => { if (poly.length >= 3) setArea(Math.max(1, Math.round(polygonAreaSqm(poly)))) }, [poly])

  const details: AssessmentDetails = useMemo(
    () => ({ material, members, perCapita, goal, ratePer1000L: rate, rain }), [material, members, perCapita, goal, rate, rain])
  const result = useMemo(() => calculate(toCalcInput(area, details)), [area, details])
  const city = nearestCity(pos[0], pos[1]).name
  const label = name.trim() || 'My roof'

  // Coordinates are rounded to about 1 km and the drawn outline is never stored.
  const record = {
    label, city, lat: round2(pos[0]), lng: round2(pos[1]), roofAreaSqm: area,
    annualLiters: result.annualHarvestable, goal: GOAL_LABEL[goal], details,
  }
  const key = JSON.stringify(record)
  const save = () => {
    const full: Assessment = { ...record, id: savedId ?? newId(), date: new Date().toISOString().slice(0, 10) }
    const exists = getSaved().some((a) => a.id === full.id)
    const ok = exists ? updateSaved(full.id, full) : addSaved(full)
    if (ok) { setSavedId(full.id); setSavedKey(key) }
    setFailedKey(ok ? null : key)
  }
  const saveState: 'saved' | 'failed' | 'idle' = failedKey === key ? 'failed' : savedKey === key ? 'saved' : 'idle'

  return {
    missing: !!editId && !editing, pos, setPos, rain, loading, retryRain: () => setPos((p) => [...p]),
    poly, setPoly, area, setArea, unit, setUnit, material, setMaterial, members, setMembers, perCapita, setPerCapita,
    goal, setGoal, rate, setRate, name, setName, label, city, result, save, saveState, isUpdate: savedId !== null,
  }
}
export type Calc = ReturnType<typeof useCalculator>
