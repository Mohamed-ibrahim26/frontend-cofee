import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'

// Button looks (variant) and sizes available.
type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

// Classes every button shares: shape, font, hover/press transition, disabled state.
const base =
  'inline-flex items-center justify-center gap-2 rounded-control font-medium transition-[background-color,border-color,transform] duration-150 active:translate-y-px disabled:pointer-events-none disabled:opacity-50'
// Per-variant colours. primary = Coffee Brown, secondary = Caramel, ghost = outlined.
const variants: Record<Variant, string> = {
  primary: 'bg-primary text-surface hover:bg-primary-strong',
  secondary: 'bg-secondary text-text hover:brightness-95',
  ghost: 'border border-border bg-surface text-text hover:border-primary',
}
// md = 40px high, lg = 48px high.
const sizes: Record<Size, string> = { md: 'h-10 px-4 text-sm', lg: 'h-12 px-6 text-base' }
// Joins the shared, variant and size classes into one class string.
const cx = (v: Variant, s: Size, extra?: string) => [base, variants[v], sizes[s], extra].filter(Boolean).join(' ')

interface Common { variant?: Variant; size?: Size }

// A normal clickable <button>. Pass onClick to make it do something.
export function Button({ variant = 'primary', size = 'md', className, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cx(variant, size, className)} {...rest} />
}

/** Router link for pages, plain anchor for in-page "#" targets. */
// Looks like a button but navigates. '#something' scrolls on the same page; any other path uses the router.
export function ButtonLink({ to, variant = 'primary', size = 'md', className, ...rest }: Common & { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const cls = cx(variant, size, className)
  return to.startsWith('#') ? <a href={to} className={cls} {...rest} /> : <Link to={to} className={cls} {...rest} />
}
