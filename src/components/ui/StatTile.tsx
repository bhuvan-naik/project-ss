import type { LucideIcon } from 'lucide-react'

interface Props { label: string; value: string; icon: LucideIcon; note?: string }

export default function StatTile({ label, value, icon: Icon, note }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card">
      <div className="flex items-center justify-between gap-2 text-sm text-slate-600">
        {label}
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-water-50 text-water-700"><Icon className="h-4 w-4" aria-hidden /></span>
      </div>
      <div className="mt-1 text-2xl font-bold tracking-tight sm:text-[1.75rem]">{value}</div>
      {note && <div className="mt-1 text-xs text-slate-500">{note}</div>}
    </div>
  )
}
