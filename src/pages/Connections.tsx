import { Link } from 'react-router-dom'
import { EmptyState } from '../components/ui'
import { members } from '../data/mock/network'
import { MemberCard } from '../features/network/MemberCard'
import { useNetwork } from '../features/network/NetworkContext'

// Your connections (/app/network/connections). Disconnecting here updates the same list everywhere.
export default function Connections() {
  const { connections } = useNetwork()
  const list = members.filter((m) => connections.has(m.id))
  return <>
    <h1 className="text-2xl font-semibold">Your connections</h1>
    <p role="status" className="-mt-2 text-sm text-muted">{list.length} {list.length === 1 ? 'connection' : 'connections'}. Prototype: sample members accept instantly, there are no real requests yet.</p>
    {list.length
      ? <div className="grid gap-4 sm:grid-cols-2">{list.map((m) => <MemberCard key={m.id} m={m} />)}</div>
      : <EmptyState><p>You have no connections yet.</p><Link className="mt-2 inline-block font-medium text-primary hover:underline" to="/app/network/people">Browse people to connect with</Link></EmptyState>}
  </>
}
