import type { ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const VARIANT: Record<Variant, string> = {
  primary: 'bg-brand-700 text-white shadow-sm hover:bg-brand-800',
  secondary: 'border border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50',
  ghost: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  danger: 'bg-red-700 text-white hover:bg-red-800',
}
const SIZE: Record<Size, string> = { sm: 'px-3 py-2 text-sm', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3.5 text-base' }

const cls = (variant: Variant, size: Size, extra: string) =>
  `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${VARIANT[variant]} ${SIZE[size]} ${extra}`

interface Style { variant?: Variant; size?: Size }

export function Button({ variant = 'secondary', size = 'md', className = '', ...rest }: Style & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cls(variant, size, className)} {...rest} />
}
export function ButtonLink({ variant = 'primary', size = 'md', className = '', ...rest }: Style & LinkProps & { className?: string }) {
  return <Link className={cls(variant, size, className)} {...rest} />
}
