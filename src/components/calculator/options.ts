import { ArrowDownToLine, BrickWall, Building2, Container, Layers, Square, Waves, type LucideIcon } from 'lucide-react'
import type { Goal, RoofMaterial } from '../../utils/rwhCalculator'

export const MATERIAL_ICON: Record<RoofMaterial, LucideIcon> = { rcc: Building2, metal: Layers, clay: BrickWall, asbestos: Square }
export const GOAL_LABEL: Record<Goal, string> = { storage: 'Storage Tank', recharge: 'Groundwater Recharge', hybrid: 'Hybrid' }
export const GOALS: { id: Goal; icon: LucideIcon; about: string }[] = [
  { id: 'storage', icon: Container, about: 'Keep rain in a tank and use it at home.' },
  { id: 'recharge', icon: ArrowDownToLine, about: 'Send rain into the ground through a pit.' },
  { id: 'hybrid', icon: Waves, about: 'Split it evenly between a tank and a pit.' },
]
