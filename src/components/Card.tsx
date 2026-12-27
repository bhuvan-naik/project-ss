import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface Props { title?: string; icon?: LucideIcon; action?: ReactNode; children: ReactNode; className?: string }

export default function Card({ title, icon: Icon, action, children, className = '' }: Props) {
  return (
    <section className={`rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card ${className}`}>
      {title && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            {Icon && <Icon className="h-5 w-5 text-brand-700" aria-hidden />}
            {title}
          </h2>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
