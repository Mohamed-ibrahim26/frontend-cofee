import { useState } from 'react'
import { Button } from '../../components/ui'

// Join/Leave (or Register/Cancel) button with clear feedback. `blocked` explains why joining is not possible (full, ended...).
// Leaving is always allowed once joined.
export function JoinButton({ on, blocked, join, leave, name, onToggle }: { on: boolean; blocked?: string; join: string; leave: string; name: string; onToggle: () => void }) {
  const [msg, setMsg] = useState('')
  if (!on && blocked) return <Button disabled>{blocked}</Button>
  return (
    <div>
      <Button variant={on ? 'ghost' : 'primary'} aria-pressed={on} onClick={() => { onToggle(); setMsg(on ? `Done: ${leave.toLowerCase()} for ${name}.` : `Done: ${join.toLowerCase()} for ${name}.`) }}>{on ? leave : join}</Button>
      <p role="status" className="mt-1.5 text-sm text-muted">{msg}</p>
    </div>
  )
}
