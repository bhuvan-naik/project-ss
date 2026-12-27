import { CITIES, type City } from '../data/cities'
import { haversineKm, type LL } from './geo'

export interface RainfallData {
  monthlyMm: number[]
  peakIntensityMmHr: number
  source: 'live' | 'fallback'
  label: string
}

export function nearestCity(lat: number, lng: number): City {
  return CITIES.reduce((best, c) => (haversineKm([lat, lng], [c.lat, c.lng] as LL) < haversineKm([lat, lng], [best.lat, best.lng] as LL) ? c : best))
}

export function fallbackFor(lat: number, lng: number): RainfallData {
  const c = nearestCity(lat, lng)
  return { monthlyMm: c.monthlyMm, peakIntensityMmHr: c.peakMmHr, source: 'fallback', label: `Built-in ${c.name} dataset` }
}

/** 10-year monthly average from Open-Meteo's free, keyless archive API. */
export async function fetchRainfall(lat: number, lng: number, signal?: AbortSignal): Promise<RainfallData> {
  const near = nearestCity(lat, lng)
  const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat.toFixed(3)}&longitude=${lng.toFixed(3)}&start_date=2014-01-01&end_date=2023-12-31&daily=precipitation_sum&timezone=auto`
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 9000)
  signal?.addEventListener('abort', () => ctrl.abort())
  try {
    const res = await fetch(url, { signal: ctrl.signal })
    if (!res.ok) throw new Error(`Open-Meteo ${res.status}`)
    const json = (await res.json()) as { daily?: { time: string[]; precipitation_sum: (number | null)[] } }
    const d = json.daily
    if (!d || d.time.length < 365) throw new Error('Incomplete data')
    const monthly = Array<number>(12).fill(0)
    d.time.forEach((t, i) => { monthly[Number(t.slice(5, 7)) - 1] += d.precipitation_sum[i] ?? 0 })
    return {
      monthlyMm: monthly.map((v) => Math.round((v / 10) * 10) / 10),
      peakIntensityMmHr: near.peakMmHr,
      source: 'live',
      label: 'Open-Meteo 10-year average (2014–2023)',
    }
  } finally {
    clearTimeout(timer)
  }
}
