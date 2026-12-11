import { NavLink, Outlet } from 'react-router-dom'

// Frame for a group of related pages (Network, Coffee World): section tabs, a prototype notice, then the page itself.
// The tabs are a 2x2 grid on phones and one row from the `sm` breakpoint.
export default function SectionLayout({ label, tabs, note }: { label: string; tabs: { to: string; label: string }[]; note: string }) {
  return (
    <>
      <nav aria-label={label} className="grid grid-cols-2 gap-1 rounded-card border border-border bg-surface p-1 sm:grid-cols-4">
        {tabs.map((t) => (
          <NavLink key={t.to} to={t.to} className={({ isActive }) => `rounded-control px-1 py-2.5 text-center text-sm font-medium transition-colors ${isActive ? 'bg-primary text-surface' : 'text-muted hover:text-text'}`}>{t.label}</NavLink>
        ))}
      </nav>
      <p className="text-xs text-muted">{note}</p>
      <Outlet />
    </>
  )
}
