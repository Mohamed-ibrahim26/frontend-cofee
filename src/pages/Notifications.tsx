import { Badge, Button, Card } from '../components/ui'
import { useProgress } from '../features/progress/ProgressContext'
import { ago } from '../utils/lists'

// Notifications (/app/notifications): level-ups, completed quests and sample items. Read state is saved per account.
export default function Notifications() {
  const { notices, read, unread, markRead, markAllRead } = useProgress()
  return <>
    <div className="flex items-center justify-between gap-3"><h1 className="text-2xl font-semibold">Notifications</h1>
      <Button variant="ghost" disabled={unread === 0} onClick={markAllRead}>Mark all read</Button></div>
    <p role="status" className="-mt-2 text-sm text-muted">{unread} unread. Items marked Sample are fictional; the others come from your own activity.</p>
    <ul className="space-y-2">{notices.map((n) => (
      <li key={n.id}><Card className={`flex items-center justify-between gap-3 p-4 text-sm ${read.has(n.id) ? 'text-muted' : 'font-medium'}`}>
        <span>{n.text} <span className="font-normal text-muted">· {ago(n.at)}</span> {n.sample && <Badge>Sample</Badge>}</span>
        {!read.has(n.id) && <Button variant="ghost" onClick={() => markRead(n.id)}>Mark read</Button>}
      </Card></li>))}</ul>
  </>
}
