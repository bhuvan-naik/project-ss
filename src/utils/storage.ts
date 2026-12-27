import type { Goal, RoofMaterial } from './rwhCalculator'
import type { RainfallData } from './rainfall'

/** Everything calculate() needs besides roof area. Missing on roofs saved before this field existed. */
export interface AssessmentDetails {
  material: RoofMaterial; members: number; perCapita: number; goal: Goal; ratePer1000L: number; rain: RainfallData
}
export interface Assessment {
  id: string; label: string; city: string; lat: number; lng: number
  roofAreaSqm: number; annualLiters: number; goal: string; date: string; seeded?: boolean
  details?: AssessmentDetails
}
const KEY = 'rwh.assessments.v1'

export function getSaved(): Assessment[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(list) ? (list as Assessment[]) : []
  } catch { return [] }
}
function write(list: Assessment[]): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(list)); return true } catch { return false }
}
export const addSaved = (a: Assessment) => write([...getSaved(), a])
export const removeSaved = (id: string) => write(getSaved().filter((a) => a.id !== id))
/** False if the roof no longer exists or storage is unavailable. */
export function updateSaved(id: string, patch: Partial<Assessment>): boolean {
  const list = getSaved()
  return list.some((a) => a.id === id) && write(list.map((a) => (a.id === id ? { ...a, ...patch, id } : a)))
}
