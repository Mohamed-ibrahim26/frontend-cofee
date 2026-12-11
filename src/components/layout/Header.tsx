import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Logo } from './Logo'
import { ButtonLink } from '../ui'
import { useAuth } from '../../features/auth/AuthContext'

// Links shown in the public top bar. `to` is the destination, `label` is the visible text. Edit this list to add or rename links.
const links = [
  { to: '/#spaces', label: 'Coffee Spaces' },
]

// Public top navigation bar (desktop menu + mobile menu button). Used by MarketingLayout.
export function Header() {
  // `open` = whether the mobile menu is expanded.
  const [open, setOpen] = useState(false)
  const { user } = useAuth()
  // The main button on the right changes with the user's state: Join (logged out), Finish setup (account created but onboarding not done), My profile (done).
  const cta = user ? { to: user.onboarded ? '/app' : '/onboarding', label: user.onboarded ? 'My profile' : 'Finish setup' } : { to: '/signup', label: 'Join' }
  // Tailwind classes shared by all nav links so they look the same.
  const item = 'rounded-control px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-text'
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" aria-label="Coffee Corner home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((l) => <NavLink key={l.to} to={l.to} className={item}>{l.label}</NavLink>)}
          {!user && <NavLink to="/login" className={item}>Log in</NavLink>}
          <ButtonLink to={cta.to} size="md" className="ml-3">{cta.label}</ButtonLink>
        </nav>
        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface md:hidden"
          aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M3 5h12M3 9h12M3 13h12" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Primary mobile" className="flex flex-col gap-1 border-t border-border px-5 py-3 md:hidden">
          {links.map((l) => <NavLink key={l.to} to={l.to} className={item} onClick={() => setOpen(false)}>{l.label}</NavLink>)}
          {!user && <NavLink to="/login" className={item} onClick={() => setOpen(false)}>Log in</NavLink>}
          <NavLink to={cta.to} className={item} onClick={() => setOpen(false)}>{cta.label}</NavLink>
        </nav>
      )}
    </header>
  )
}
