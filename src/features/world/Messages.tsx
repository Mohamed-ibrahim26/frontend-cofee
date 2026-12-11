import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, EmptyState } from '../../components/ui'
import { fieldBase } from '../../components/ui/Input'
import { members } from '../../data/mock/network'
import { ago } from '../../utils/lists'
import { useAuth } from '../auth/AuthContext'
import { useWorld } from './WorldContext'

// Message list plus a write box for one thread (a room, an idea's feedback, or an event).
// Only people who joined (`canPost`) can write; everyone else sees `locked`. Messages are stored in this browser only: nobody else is connected.
export function Messages({ thread, canPost, locked }: { thread: string; canPost: boolean; locked: string }) {
  const { user } = useAuth()
  const { messages, addMessage } = useWorld()
  const [text, setText] = useState(''); const [err, setErr] = useState('')
  const list = messages.filter((m) => m.thread === thread).sort((a, b) => a.at - b.at)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (text.trim().length < 3) return setErr('Write at least 3 characters.')
    addMessage(thread, text.trim()); setText(''); setErr('')
  }
  return (
    <div className="space-y-3">
      {list.length
        ? <ul aria-label="Messages" className="space-y-2">{list.map((m) => {
            const author = members.find((x) => x.id === m.authorId)
            return (
              <li key={m.id} className="rounded-control border border-border bg-surface p-3 text-sm">
                <p className="font-medium">{author ? <Link className="hover:underline" to={`/app/network/people/${author.id}`}>{author.name}</Link> : `${user?.name} (you)`} <span className="font-normal text-muted">· {ago(m.at)}</span></p>
                <p className="mt-1">{m.text}</p>
              </li>
            )
          })}</ul>
        : <EmptyState>No messages yet. Start the conversation.</EmptyState>}
      {canPost
        ? <form onSubmit={submit} noValidate className="space-y-2">
            <label className="sr-only" htmlFor={`msg-${thread}`}>Write a message</label>
            <textarea id={`msg-${thread}`} rows={2} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message" className={`${fieldBase} h-auto border-border py-2`} />
            <p role="alert" className="min-h-4 text-xs font-medium">{err}</p>
            <Button type="submit">Send</Button>
          </form>
        : <p className="rounded-control border border-dashed border-border p-3 text-sm text-muted">{locked}</p>}
    </div>
  )
}
