import type { ReactNode } from 'react'

export default function PageHeader({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 pt-2">
      <div>
        <h1 className="text-title">{title}</h1>
        <p className="mt-2 max-w-2xl text-slate-600">{children}</p>
      </div>
      {action}
    </div>
  )
}
