import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { Logo } from '../components/layout/Logo'
import { SkipLink } from '../components/layout/SkipLink'
import { Badge, Button, Card } from '../components/ui'
import { coffeeSpaces } from '../data/spaces'
import { useAuth } from '../features/auth/AuthContext'
import { WorldProvider } from '../features/world/WorldContext'
import { NetworkProvider } from '../features/network/NetworkContext'
import { ProgressProvider, useProgress } from '../features/progress/ProgressContext'
import { FeedProvider, useFeed } from '../features/feed/FeedContext'

// Sidebar links for the logged-in app.
const nav = [{ to: '/app', label: 'Home', end: true }, { to: '/app/spaces', label: 'Coffee Spaces', end: false }, { to: '/app/search', label: 'Explore', end: false }, { to: '/app/network', label: 'Network', end: false }, { to: '/app/world', label: 'Coffee World', end: false }, { to: '/app/progress', label: 'Progress', end: false }, { to: '/app/saved', label: 'Saved', end: false }, { to: '/app/profile', label: 'Profile', end: false }]

// Right column: trending topics (counted from tags in posts) and the user's spaces.
// Total XP shown in the top bar; links to the progress page.
function XpChip() {
  const { xp } = useProgress()
  return <Link to="/app/progress" aria-label={`${xp} XP, open progress`}><Badge tone="xp">{xp} XP</Badge></Link>
}

// Bell in the top bar with the number of unread notifications; opens the notifications page.
function NotificationBell() {
  const { unread } = useProgress()
  return (
    <Link to="/app/notifications" aria-label={`Notifications, ${unread} unread`} className="relative inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface hover:border-primary">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10.3 20a2 2 0 0 0 3.4 0" /></svg>
      {unread > 0 && <span className="absolute -right-1.5 -top-1.5 min-w-5 rounded-full bg-primary px-1 text-center text-xs font-medium text-surface">{unread}</span>}
    </Link>
  )
}

function RightPanel() {
  const { posts } = useFeed()
  const { user } = useAuth()
  // Counts how many times each tag is used.
  const counts = posts.flatMap((p) => p.tags).reduce<Record<string, number>>((m, t) => ({ ...m, [t]: (m[t] ?? 0) + 1 }), {})
  const trending = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6)
  return (
    <aside className="space-y-4 md:col-start-2 lg:col-start-auto" aria-label="Side panel">
      <Card className="p-4"><h2 className="font-heading font-semibold">Trending topics</h2>
        <ul className="mt-3 flex flex-wrap gap-2">{trending.map(([t, n]) => <li key={t}><Badge>#{t} · {n}</Badge></li>)}</ul></Card>
      <Card className="p-4"><h2 className="font-heading font-semibold">Your spaces</h2>
        <ul className="mt-3 space-y-1.5 text-sm">{coffeeSpaces.filter((s) => user?.spaces.includes(s.slug)).map((s) => <li key={s.slug}><Link className="text-primary hover:underline" to={`/app/spaces/${s.slug}`}>{s.name}</Link></li>)}</ul></Card>
      <Link to="/app/progress" className="block px-1 text-sm font-medium text-primary hover:underline">See your quests and XP</Link>
    </aside>
  )
}

// Layout for every /app page: top bar with search, sidebar, page content (<Outlet />) and right panel. Redirects to login/onboarding if needed.
export default function AppShell() {
  const { user, logOut } = useAuth()
  // Function to navigate from code (used by the search box).
  const go = useNavigate()
  if (!user) return <Navigate to="/login" replace />
  if (!user.onboarded) return <Navigate to="/onboarding" replace />
  // Sidebar link style: filled when active.
  const item = ({ isActive }: { isActive: boolean }) => `rounded-control px-3 py-2.5 text-center text-sm font-medium transition-colors md:text-left ${isActive ? 'bg-primary text-surface' : 'text-muted hover:text-text'}`
  return (
    <ProgressProvider>
    <FeedProvider>
      <NetworkProvider>
      <WorldProvider>
      <SkipLink />
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-y-2 px-5 py-2">
          <Link to="/app" aria-label="Coffee Corner home"><Logo /></Link>
          <form role="search" className="order-last w-full sm:order-none sm:mx-4 sm:w-auto sm:max-w-sm sm:flex-1" onSubmit={(e) => { e.preventDefault(); const q = new FormData(e.currentTarget).get('q'); go(`/app/search?q=${encodeURIComponent(String(q ?? ''))}`) }}><label className="sr-only" htmlFor="q">Search</label><input id="q" name="q" type="search" placeholder="Search posts, tags, spaces" className="h-10 w-full rounded-control border border-border bg-surface px-3 text-sm hover:border-primary" /></form>
          <div className="flex items-center gap-3"><XpChip />
          <NotificationBell />
          <span className="hidden text-sm text-muted sm:inline">{user.name}</span><Button variant="ghost" onClick={logOut}>Log out</Button></div>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-6 md:grid-cols-[12rem_1fr] lg:grid-cols-[12rem_1fr_17rem]">
        <nav aria-label="App" className="grid grid-cols-3 gap-1 md:flex md:flex-col">{nav.map((n) => <NavLink key={n.to} to={n.to} end={n.end} className={item}>{n.label}</NavLink>)}</nav>
        <main id="main" className="min-w-0 space-y-4"><Outlet /></main>
        <RightPanel />
      </div>
    </WorldProvider>
      </NetworkProvider>
    </FeedProvider>
    </ProgressProvider>
  )
}
