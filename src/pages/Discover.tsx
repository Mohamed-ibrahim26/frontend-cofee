import { Link, useSearchParams } from 'react-router-dom'
import { Badge, Card, EmptyState } from '../components/ui'
import { coffeeSpaces } from '../data/spaces'
import { matches } from '../utils/lists'
import { useFeed } from '../features/feed/FeedContext'
import { PostCard } from '../features/feed/PostCard'

// Explore (/app/search) and search results. With no ?q= it shows topics and spaces; with ?q= it filters posts and spaces.
export default function Discover() {
  const [sp] = useSearchParams(); const q = (sp.get('q') ?? '').trim().toLowerCase(); const { posts } = useFeed()
  // All unique tags used in posts.
  const tags = [...new Set(posts.flatMap((p) => p.tags))]
  if (!q) return <>
    <h1 className="text-2xl font-semibold">Explore</h1>
    <Card className="p-5"><h2 className="font-heading font-semibold">Browse by topic</h2><ul className="mt-3 flex flex-wrap gap-2">{tags.map((t) => <li key={t}><Link to={`/app/search?q=${encodeURIComponent(t)}`}><Badge>#{t}</Badge></Link></li>)}</ul></Card>
    <Card className="p-5"><h2 className="font-heading font-semibold">Coffee Spaces</h2><ul className="mt-3 space-y-2 text-sm">{coffeeSpaces.map((s) => <li key={s.slug}><Link className="font-medium text-primary hover:underline" to={`/app/spaces/${s.slug}`}>{s.name}</Link> <span className="text-muted">{s.tagline}</span></li>)}</ul></Card></>
  // Posts whose title, text, author or tags contain the search words.
  const hits = posts.filter((p) => matches(q, p.title, p.body, p.author, ...p.tags))
  const spaces = coffeeSpaces.filter((s) => matches(q, s.name, s.description))
  return <>
    <h1 className="text-2xl font-semibold">Results for "{sp.get('q')}"</h1>
    {spaces.length > 0 && <Card className="p-4"><ul className="space-y-1 text-sm">{spaces.map((s) => <li key={s.slug}><Link className="font-medium text-primary hover:underline" to={`/app/spaces/${s.slug}`}>{s.name}</Link></li>)}</ul></Card>}
    {hits.length ? <div className="space-y-4">{hits.map((p) => <PostCard key={p.id} post={p} />)}</div> : <EmptyState>No posts match. Try a shorter or different word.</EmptyState>}
  </>
}
