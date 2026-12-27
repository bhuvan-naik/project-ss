import { Link, NavLink } from 'react-router-dom'
import { Droplets } from 'lucide-react'
import { ButtonLink } from './ui/Button'

const links: [string, string][] = [['/', 'Home'], ['/calculator', 'Calculator'], ['/dashboard', 'Dashboard'], ['/awareness', 'Awareness'], ['/policies', 'Policies']]
const cls = ({ isActive }: { isActive: boolean }) =>
  `whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${isActive ? 'bg-brand-50 text-brand-800' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`

export default function Navbar() {
  return (
    <header className="sticky top-0 z-[1000] border-b border-slate-200 bg-white/90 backdrop-blur-xl print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand-700 text-white"><Droplets className="h-5 w-5" aria-hidden /></span>
          RainReserve
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{label}</NavLink>)}
        </nav>
        <ButtonLink to="/calculator" size="sm">Calculate my roof</ButtonLink>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-4 pb-2 md:hidden" aria-label="Main mobile">
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{label}</NavLink>)}
      </nav>
    </header>
  )
}
