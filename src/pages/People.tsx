import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, Card, EmptyState, FilterChips, Input } from '../components/ui'
import { members, startups } from '../data/mock/network'
import { roles, skillOptions } from '../data/onboarding'
import { coffeeSpaces } from '../data/spaces'
import { useFeed } from '../features/feed/FeedContext'
import { ProfilePreview } from '../features/auth/ProfilePreview'
import { ConnectButton, MemberCard } from '../features/network/MemberCard'
import { OpportunityCard } from '../features/network/OpportunityCard'
import { useNetwork } from '../features/network/NetworkContext'
import { matches } from '../utils/lists'
import NotFound from './NotFound'

const roleNames = roles.map((r) => r.name)
const spaceNames = coffeeSpaces.map((s) => s.name)

// People directory (/app/network/people): search plus filters by role, skill and interest (Coffee Space).
export function PeopleDirectory() {
  const [q, setQ] = useState('')
  const [role, setRole] = useState<string | null>(null)
  const [skill, setSkill] = useState<string | null>(null)
  const [space, setSpace] = useState<string | null>(null)
  const slug = coffeeSpaces.find((s) => s.name === space)?.slug
  const list = members.filter((m) => matches(q, m.name, m.headline, m.role, m.skills.join(' ')) && (!role || m.role === role) && (!skill || m.skills.includes(skill)) && (!slug || m.interests.includes(slug)))
  const reset = () => { setQ(''); setRole(null); setSkill(null); setSpace(null) }
  return <>
    <h1 className="text-2xl font-semibold">People</h1>
    <Input label="Search people" placeholder="Name, headline, role or skill" value={q} onChange={(e) => setQ(e.target.value)} />
    <FilterChips title="Role" label="role" options={roleNames} value={role} onChange={setRole} />
    <FilterChips title="Skill" label="skill" options={skillOptions} value={skill} onChange={setSkill} />
    <FilterChips title="Interest" label="interest" options={spaceNames} value={space} onChange={setSpace} />
    <p role="status" className="text-sm text-muted">{list.length} {list.length === 1 ? 'member' : 'members'}</p>
    {list.length
      ? <div className="grid gap-4 sm:grid-cols-2">{list.map((m) => <MemberCard key={m.id} m={m} />)}</div>
      : <EmptyState><p>No members match these filters.</p><Button className="mt-3" variant="ghost" onClick={reset}>Clear search and filters</Button></EmptyState>}
  </>
}

// Profile of one sample member (/app/network/people/:id). Activity is counted from the same sample posts and replies shown in the feeds.
export function MemberProfile() {
  const { id } = useParams()
  const { posts, comments } = useFeed()
  const { opportunities } = useNetwork()
  const m = members.find((x) => x.id === id)
  if (!m) return <NotFound />
  const written = posts.filter((p) => p.author === m.name)
  const replies = comments.filter((c) => c.author === m.name).length
  const helpful = written.reduce((sum, p) => sum + p.helpful, 0)
  const founded = startups.filter((s) => s.founderId === m.id)
  const offers = opportunities.filter((o) => o.authorId === m.id)
  return <>
    <Link to="/app/network/people" className="text-sm font-medium text-primary hover:underline">Back to people</Link>
    <h1 className="sr-only">{m.name}</h1>
    <ProfilePreview p={{ name: m.name, role: m.role, headline: m.headline, skills: m.skills, spaces: m.interests, experience: m.experience }} />
    <ConnectButton member={m} />
    <Card className="p-5">
      <h2 className="font-heading text-lg font-semibold">Contributions</h2>
      <p className="mt-1 text-sm text-muted">{written.length} {written.length === 1 ? 'post' : 'posts'} · {replies} {replies === 1 ? 'reply' : 'replies'} · {helpful} helpful marks received</p>
      {written.length > 0 && <ul className="mt-3 space-y-1.5 text-sm">{written.slice(0, 3).map((p) => <li key={p.id}><Link className="text-primary hover:underline" to={`/app/posts/${p.id}`}>{p.title}</Link></li>)}</ul>}
    </Card>
    {founded.length > 0 && <Card className="p-5"><h2 className="font-heading text-lg font-semibold">Startups</h2>
      <ul className="mt-3 space-y-1.5 text-sm">{founded.map((s) => <li key={s.id}><Link className="text-primary hover:underline" to={`/app/network/startups/${s.id}`}>{s.name}</Link> <Badge>{s.stage}</Badge></li>)}</ul></Card>}
    {offers.length > 0 && <><h2 className="font-heading text-lg font-semibold">Open opportunities</h2>{offers.map((o) => <OpportunityCard key={o.id} o={o} />)}</>}
  </>
}
