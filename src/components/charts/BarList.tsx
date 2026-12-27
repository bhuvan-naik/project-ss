export interface BarRow { id: string; label: string; value: number; text: string }

/** Ranked horizontal bars. Every value is printed, so no tooltip or table is needed. */
export default function BarList({ rows, label }: { rows: BarRow[]; label: string }) {
  const max = Math.max(...rows.map((r) => r.value), 0)
  return (
    <ul aria-label={label} className="space-y-3">
      {rows.map((r) => (
        <li key={r.id} className="text-sm">
          <div className="mb-1 flex justify-between gap-3">
            <span className="min-w-0 truncate text-slate-700" title={r.label}>{r.label}</span>
            <span className="shrink-0 font-semibold tabular-nums">{r.text}</span>
          </div>
          <div className="h-2.5 rounded-r bg-slate-100">
            <div className="h-full rounded-r bg-water-600 transition-all" style={{ width: `${max > 0 ? (r.value / max) * 100 : 0}%` }} />
          </div>
        </li>
      ))}
    </ul>
  )
}
