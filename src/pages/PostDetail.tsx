import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, Card } from '../components/ui'
import type { Comment } from '../data/mock/posts'
import { useAuth } from '../features/auth/AuthContext'
import { DEMO_AUTHOR, useFeed } from '../features/feed/FeedContext'
import { PostCard } from '../features/feed/PostCard'
import NotFound from './NotFound'

// Small reply form used for top-level replies and replies to replies.
function Reply({ onSend, label }: { onSend: (b: string) => boolean; label: string }) {
  const [v, setV] = useState(''); const [err, setErr] = useState('')
  return <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); if (v.trim().length < 5) return setErr('Write a few words first.'); if (!onSend(v.trim())) return setErr('You already posted this exact reply.'); setV(''); setErr('') }}>
    <label className="sr-only" htmlFor={label}>{label}</label>
    <textarea id={label} rows={2} value={v} onChange={(e) => setV(e.target.value)} placeholder={label} className="w-full rounded-control border border-border bg-surface px-3 py-2 text-sm hover:border-primary" />
    <p role="alert" className="min-h-4 text-xs font-medium">{err}</p><Button type="submit" size="md">Reply</Button></form>
}

// Single post page (/app/posts/:id) with replies and Accept as advice.
export default function PostDetail() {
  const { id } = useParams(); const { user } = useAuth(); const { posts, comments, accepted, acceptComment, addComment, addDemoReply } = useFeed()
  const [replyTo, setReplyTo] = useState<string | null>(null)
  const post = posts.find((p) => p.id === id)
  if (!post || !user) return <NotFound />
  // True only for posts written by the logged-in user in this session (they can accept replies).
  const mine = post.id.startsWith('u')
  // All replies of this post.
  const list = comments.filter((c) => c.postId === post.id)
  // Draws one reply and, recursively, its answers.
  const node = (c: Comment, depth: number): React.ReactNode => (
    <li key={c.id} className={depth ? 'ml-6 border-l border-border pl-4' : ''}>
      <div className="rounded-control border border-border bg-surface p-3 text-sm">
        <p className="font-medium">{c.author} {accepted.has(c.id) && <Badge tone="success">Accepted advice</Badge>}</p>
        <p className="mt-1">{c.body}</p>
        <div className="mt-2 flex gap-4">
          {depth === 0 && <button className="font-medium text-primary hover:underline" onClick={() => setReplyTo(replyTo === c.id ? null : c.id)}>Reply</button>}
          {mine && c.author !== user.name && !accepted.has(c.id) && <button className="font-medium text-primary hover:underline" onClick={() => acceptComment(c.id)}>Accept as advice</button>}
        </div>
      </div>
      {replyTo === c.id && <div className="mt-2"><Reply label="Write a reply" onSend={(b) => { const ok = addComment(post.id, b, c.id); if (ok) setReplyTo(null); return ok }} /></div>}
      <ul className="mt-2 space-y-2">{list.filter((r) => r.parentId === c.id).map((r) => node(r, depth + 1))}</ul>
    </li>)
  return <>
    <Link to={`/app/spaces/${post.space}`} className="text-sm font-medium text-primary hover:underline">Back to space</Link>
    <h1 className="sr-only">{post.title}</h1>
    <PostCard post={post} />
    <Card className="p-5"><h2 className="text-lg font-semibold">{list.length} {list.length === 1 ? 'reply' : 'replies'}</h2>
      <ul className="mt-3 space-y-3">{list.filter((c) => !c.parentId).map((c) => node(c, 0))}</ul>
      {!list.length && <p className="mt-2 text-sm text-muted">No replies yet. Be the first to help.</p>}
      {mine && !list.some((c) => c.author === DEMO_AUTHOR) && <div className="mt-4 rounded-control border border-dashed border-border p-3 text-sm"><p className="text-muted">Prototype tool: no other members exist yet, so you can add one clearly labelled sample reply to try "Accept as advice".</p><Button className="mt-2" variant="ghost" onClick={() => addDemoReply(post.id)}>Add a sample reply</Button></div>}
      <div className="mt-4"><Reply label="Add a reply" onSend={(b) => addComment(post.id, b)} /></div></Card>
  </>
}
