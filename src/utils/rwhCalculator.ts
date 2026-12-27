export type RoofMaterial = 'rcc' | 'metal' | 'clay' | 'asbestos'
export type Goal = 'storage' | 'recharge' | 'hybrid'

export const ROOF_MATERIALS: { id: RoofMaterial; label: string; coeff: number }[] = [
  { id: 'rcc', label: 'Concrete / RCC', coeff: 0.85 },
  { id: 'metal', label: 'Metal sheet', coeff: 0.9 },
  { id: 'clay', label: 'Clay / brick tiles', coeff: 0.75 },
  { id: 'asbestos', label: 'Asbestos', coeff: 0.8 },
]
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
export const TANKER_LITERS = 6000

export interface CalcInput {
  roofAreaSqm: number
  monthlyRainfallMm: number[]
  material: RoofMaterial
  members: number
  dailyDemandPerCapita: number
  goal: Goal
  peakIntensityMmHr: number
  /** ₹ per 1,000 L of purchased water */
  ratePer1000L: number
}
export interface BoqItem { item: string; qty: number; unit: string; rate: number; amount: number }
export interface CalcResult {
  runoffCoefficient: number
  annualRainfallMm: number
  annualHarvestable: number
  annualDemand: number
  demandMetPct: number
  tankersSaved: number
  firstFlushLiters: number
  peakFlowLpm: number
  downpipe: '3 in' | '4 in' | '6 in'
  storageTankLiters: number
  pit: { volumeM3: number; sideM: number; depthM: number }
  boq: BoqItem[]
  totalCost: number
  annualSavings: number
  paybackYears: number
  monthlySupply: number[]
  monthlyDemand: number[]
}

/** L = A(m²) × (R(mm)/1000) × C × 1000 */
export const harvestableLiters = (roofAreaSqm: number, rainfallMm: number, c: number) =>
  roofAreaSqm * (rainfallMm / 1000) * c * 1000

const roundUp = (v: number, step: number) => Math.ceil(v / step) * step
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

export function calculate(i: CalcInput): CalcResult {
  const c = ROOF_MATERIALS.find((m) => m.id === i.material)!.coeff
  const area = Math.max(0, i.roofAreaSqm)
  const annualRainfallMm = i.monthlyRainfallMm.reduce((s, v) => s + v, 0)
  const annualHarvestable = harvestableLiters(area, annualRainfallMm, c)
  const annualDemand = i.members * i.dailyDemandPerCapita * 365
  const demandMetPct = annualDemand > 0 ? Math.min(100, (annualHarvestable / annualDemand) * 100) : 0
  const monthlySupply = i.monthlyRainfallMm.map((mm) => harvestableLiters(area, mm, c))
  const monthlyDemand = DAYS.map((d) => i.members * i.dailyDemandPerCapita * d)

  const firstFlushLiters = area * 2
  // 1 mm over 1 m² = 1 L, so peak flow (L/min) = A × i × C / 60
  const peakFlowLpm = (area * i.peakIntensityMmHr * c) / 60
  const downpipe = peakFlowLpm <= 120 ? '3 in' : peakFlowLpm <= 250 ? '4 in' : '6 in'

  const wantsTank = i.goal !== 'recharge'
  const wantsPit = i.goal !== 'storage'
  const share = i.goal === 'hybrid' ? 0.5 : 1
  const storageTankLiters = wantsTank ? roundUp(clamp(annualHarvestable * 0.12 * share, 1000, 30000), 500) : 0
  // Pit sized for 15 minutes of peak runoff
  const pitVol = wantsPit ? Math.max(1.5, ((c * area * i.peakIntensityMmHr * 0.25) / 1000) * share) : 0
  const depthM = 2.5
  const sideM = wantsPit ? Math.max(1, Math.round(Math.sqrt(pitVol / depthM) * 10) / 10) : 0

  const perimeter = 4 * Math.sqrt(Math.max(area, 1))
  const pipeRate = { '3 in': 180, '4 in': 280, '6 in': 520 }[downpipe]
  const rows: Omit<BoqItem, 'amount'>[] = [
    { item: 'Roof gutter (PVC / GI)', qty: Math.round(perimeter), unit: 'm', rate: 350 },
    { item: `PVC downpipe ${downpipe}`, qty: 6, unit: 'm', rate: pipeRate },
    { item: 'First-flush diverter (incl. fittings)', qty: Math.max(1, Math.round(firstFlushLiters)), unit: 'L', rate: 9 },
    { item: 'Sand–charcoal filter unit', qty: 1, unit: 'set', rate: 4000 + 6 * area },
  ]
  if (wantsTank) rows.push({ item: 'Storage tank (HDPE / sump)', qty: storageTankLiters, unit: 'L', rate: 11 })
  if (wantsPit) rows.push({ item: 'Recharge pit (excavation, media, cover)', qty: Math.round(pitVol * 10) / 10, unit: 'm³', rate: 5500 })
  const subtotal = rows.reduce((s, r) => s + r.qty * r.rate, 0)
  rows.push({ item: 'Labour, plumbing & contingency (12%)', qty: 1, unit: 'lot', rate: subtotal * 0.12 })
  const boq: BoqItem[] = rows.map((r) => ({ ...r, amount: r.qty * r.rate }))
  const totalCost = boq.reduce((s, r) => s + r.amount, 0)

  // Water credited as savings: stored water offsets purchase; recharge counted at 70% efficiency
  const usedFromTank =
    i.goal === 'storage' ? Math.min(annualHarvestable, annualDemand)
    : i.goal === 'hybrid' ? Math.min(annualHarvestable / 2, annualDemand) : 0
  const recharged = i.goal === 'recharge' ? annualHarvestable * 0.7 : i.goal === 'hybrid' ? (annualHarvestable / 2) * 0.7 : 0
  const annualSavings = ((usedFromTank + recharged) / 1000) * i.ratePer1000L
  const paybackYears = annualSavings > 0 ? totalCost / annualSavings : Infinity

  return {
    runoffCoefficient: c, annualRainfallMm, annualHarvestable, annualDemand, demandMetPct,
    tankersSaved: annualHarvestable / TANKER_LITERS, firstFlushLiters, peakFlowLpm, downpipe,
    storageTankLiters, pit: { volumeM3: pitVol, sideM, depthM }, boq, totalCost, annualSavings, paybackYears,
    monthlySupply, monthlyDemand,
  }
}
