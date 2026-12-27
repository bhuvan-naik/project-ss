import { calculate, type CalcInput, type CalcResult } from './rwhCalculator'
import type { Assessment, AssessmentDetails } from './storage'

export const toCalcInput = (roofAreaSqm: number, d: AssessmentDetails): CalcInput => ({
  roofAreaSqm, monthlyRainfallMm: d.rain.monthlyMm, material: d.material, members: d.members,
  dailyDemandPerCapita: d.perCapita, goal: d.goal, peakIntensityMmHr: d.rain.peakIntensityMmHr, ratePer1000L: d.ratePer1000L,
})

/** Null for roofs saved before details were stored. */
export const resultFor = (a: Assessment): CalcResult | null => (a.details ? calculate(toCalcInput(a.roofAreaSqm, a.details)) : null)
