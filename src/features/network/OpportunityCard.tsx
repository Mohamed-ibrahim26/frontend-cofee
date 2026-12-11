import { Link } from 'react-router-dom'
import { Badge, Card } from '../../components/ui'
import { members, startups, type Opportunity } from '../../data/mock/network'
import { useAuth } from '../auth/AuthContext'
import { ME } from './NetworkContext'

// One collaboration opportunity: type, title, who posted it, the startup it belongs to, and the skills it needs.
export function OpportunityCard({ o }: { o: Opportunity }) {
  const { user } = useAuth()
  const author = members.find((m) => m.id === o.authorId)
  const startup = startups.find((s) => s.id === o.startupId)
  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-center gap-2"><Badge tone="xp">{o.type}</Badge>{o.authorId === ME && <Badge tone="success">Yours</Badge>}</div>
      <h3 className="mt-3 text-lg font-semibold leading-snug">{o.title}</h3>
      <p className="mt-1 text-sm text-muted">
        {author ? <Link className="text-primary hover:underline" to={`/app/network/people/${author.id}`}>{author.name}</Link> : user?.name}
        {startup && <> · <Link className="text-primary hover:underline" to={`/app/network/startups/${startup.id}`}>{startup.name}</Link></>}
      </p>
      <p className="mt-3 text-[15px]">{o.description}</p>
      <p className="mt-3 text-sm font-medium">Skills needed</p>
      <ul className="mt-1.5 flex flex-wrap gap-2">{o.skills.map((s) => <li key={s}><Badge>{s}</Badge></li>)}</ul>
    </Card>
  )
}
