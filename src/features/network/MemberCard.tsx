import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Badge, Button, Card } from '../../components/ui'
import type { Member } from '../../data/mock/network'
import { useNetwork } from './NetworkContext'

// Connect / Disconnect control with a visible status. The hidden status text is read out by screen readers.
export function ConnectButton({ member }: { member: Member }) {
  const { connections, connect, disconnect } = useNetwork()
  const [msg, setMsg] = useState('')
  return (
    <div className="flex flex-wrap items-center gap-2">
      {connections.has(member.id)
        ? <><Badge tone="success">Connected</Badge><Button variant="ghost" onClick={() => { disconnect(member.id); setMsg(`Disconnected from ${member.name}.`) }}>Disconnect</Button></>
        : <Button onClick={() => { connect(member.id); setMsg(`You are now connected with ${member.name}.`) }}>Connect</Button>}
      <span role="status" className="sr-only">{msg}</span>
    </div>
  )
}

// Professional summary of one member, used in the directory, the connections list and startup pages.
export function MemberCard({ m }: { m: Member }) {
  return (
    <Card className="flex flex-col p-5">
      <div className="flex items-center gap-3">
        <Avatar name={m.name} />
        <div className="min-w-0">
          <h3 className="font-heading text-lg font-semibold leading-tight"><Link to={`/app/network/people/${m.id}`} className="hover:underline">{m.name}</Link></h3>
          <Badge>{m.role}</Badge>
        </div>
      </div>
      <p className="mt-3 flex-1 text-sm text-muted">{m.headline}</p>
      <ul className="mt-3 flex flex-wrap gap-2">{m.skills.map((s) => <li key={s}><Badge tone="xp">{s}</Badge></li>)}</ul>
      <div className="mt-4"><ConnectButton member={m} /></div>
    </Card>
  )
}
