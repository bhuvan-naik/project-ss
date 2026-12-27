import { CITIES } from './cities'
import { ROOF_MATERIALS, harvestableLiters, type RoofMaterial } from '../utils/rwhCalculator'
import type { Assessment } from '../utils/storage'

const SEEDS: { label: string; cityId: string; dLat: number; dLng: number; area: number; material: RoofMaterial; goal: string }[] = [
  { label: 'Campus case study · Engineering block', cityId: 'bengaluru', dLat: 0.04, dLng: -0.03, area: 1800, material: 'rcc', goal: 'Hybrid' },
  { label: 'Campus case study · Girls hostel', cityId: 'bengaluru', dLat: -0.05, dLng: 0.06, area: 950, material: 'rcc', goal: 'Storage Tank' },
  { label: 'Residential villa', cityId: 'bengaluru', dLat: 0.09, dLng: 0.02, area: 160, material: 'clay', goal: 'Hybrid' },
  { label: 'Apartment society terrace', cityId: 'chennai', dLat: 0.03, dLng: -0.04, area: 620, material: 'rcc', goal: 'Groundwater Recharge' },
  { label: 'Primary school roof', cityId: 'mumbai', dLat: 0.06, dLng: 0.01, area: 480, material: 'metal', goal: 'Storage Tank' },
  { label: 'Row house', cityId: 'pune', dLat: -0.03, dLng: 0.04, area: 110, material: 'rcc', goal: 'Hybrid' },
  { label: 'Community hall', cityId: 'hyderabad', dLat: 0.05, dLng: -0.05, area: 380, material: 'asbestos', goal: 'Groundwater Recharge' },
  { label: 'Small warehouse', cityId: 'delhi', dLat: -0.04, dLng: 0.03, area: 700, material: 'metal', goal: 'Storage Tank' },
  { label: 'Coastal home', cityId: 'kochi', dLat: 0.02, dLng: 0.02, area: 140, material: 'clay', goal: 'Hybrid' },
  { label: 'Housing block', cityId: 'kolkata', dLat: 0.03, dLng: 0.05, area: 520, material: 'rcc', goal: 'Storage Tank' },
]

export function buildSeeds(): Assessment[] {
  return SEEDS.map((s, i) => {
    const c = CITIES.find((x) => x.id === s.cityId)!
    const coeff = ROOF_MATERIALS.find((m) => m.id === s.material)!.coeff
    const rain = c.monthlyMm.reduce((a, b) => a + b, 0)
    return {
      id: `seed-${i}`, label: s.label, city: c.name,
      lat: Math.round((c.lat + s.dLat) * 100) / 100, lng: Math.round((c.lng + s.dLng) * 100) / 100,
      roofAreaSqm: s.area, annualLiters: harvestableLiters(s.area, rain, coeff), goal: s.goal,
      date: '2026-08-01', seeded: true,
    }
  })
}
