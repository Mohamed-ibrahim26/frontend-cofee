import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, Card, EmptyState, FilterChips, Input } from '../components/ui'
import { industries, members, stages, startups } from '../data/mock/network'
import { MemberCard } from '../features/network/MemberCard'
import { OpportunityCard } from '../features/network/OpportunityCard'
import { useNetwork } from '../features/network/NetworkContext'
import { matches } from '../utils/lists'
import NotFound from './NotFound'

// Startup directory (/app/network/startups): search plus filters by industry and stage.
export function StartupDirectory() {
  const [q, setQ] = useState('')
  const [industry, setIndustry] = useState<string | null>(null)
  const [stage, setStage] = useState<string | null>(null)
  const list = startups.filter((s) => matches(q, s.name, s.tagline, s.description, s.industry) && (!industry || s.industry === industry) && (!stage || s.stage === stage))
  return <>
    <h1 className="text-2xl font-semibold">Startups</h1>
    <Input label="Search startups" placeholder="Name, idea or industry" value={q} onChange={(e) => setQ(e.target.value)} />
    <FilterChips title="Industry" label="industry" options={industries} value={industry} onChange={setIndustry} />
    <FilterChips title="Stage" label="stage" options={stages} value={stage} onChange={setStage} />
    <p role="status" className="text-sm text-muted">{list.length} {list.length === 1 ? 'startup' : 'startups'}</p>
    {list.length
      ? <div className="grid gap-4 sm:grid-cols-2">{list.map((s) => (
          <Card key={s.id} className="flex flex-col p-5">
            <h3 className="font-heading text-lg font-semibold leading-tight"><Link to={`/app/network/startups/${s.id}`} className="hover:underline">{s.name}</Link></h3>
            <p className="mt-1 flex-1 text-sm text-muted">{s.tagline}</p>
            <div className="mt-3 flex gap-2"><Badge>{s.industry}</Badge><Badge tone="xp">{s.stage}</Badge></div>
          </Card>))}</div>
      : <EmptyState><p>No startups match these filters.</p><Button className="mt-3" variant="ghost" onClick={() => { setQ(''); setIndustry(null); setStage(null) }}>Clear search and filters</Button></EmptyState>}
  </>
}

// One startup (/app/network/startups/:id): description, founder, and the opportunities it has published.
export function StartupProfile() {
  const { id } = useParams()
  const { opportunities } = useNetwork()
  const s = startups.find((x) => x.id === id)
  if (!s) return <NotFound />
  const founder = members.find((m) => m.id === s.founderId)
  const offers = opportunities.filter((o) => o.startupId === s.id)
  return <>
    <Link to="/app/network/startups" className="text-sm font-medium text-primary hover:underline">Back to startups</Link>
    <Card className="p-6">
      <h1 className="text-2xl font-semibold">{s.name}</h1>
      <p className="mt-1 font-medium text-primary">{s.tagline}</p>
      <div className="mt-3 flex gap-2"><Badge>{s.industry}</Badge><Badge tone="xp">{s.stage}</Badge></div>
      <p className="mt-4 max-w-prose text-muted">{s.description}</p>
    </Card>
    {founder && <><h2 className="font-heading text-lg font-semibold">Founder</h2><MemberCard m={founder} /></>}
    <h2 className="font-heading text-lg font-semibold">Collaboration opportunities</h2>
    {offers.length ? offers.map((o) => <OpportunityCard key={o.id} o={o} />) : <EmptyState>This startup has no open opportunities right now.</EmptyState>}
  </>
}
