import { useState } from 'react'
import { Button, Card, Input } from '../../components/ui'
import { fieldBase } from '../../components/ui/Input'
import { coffeeSpaces } from '../../data/spaces'
import { postTypes, type PostType } from '../../data/mock/posts'
import { useAuth } from '../auth/AuthContext'
import { useFeed } from './FeedContext'

// Form to publish a post. `spaceSlugs` = spaces the person may post in; `fixed` hides the space picker (used on a space page).
// It starts collapsed as a single button so it does not push the feed down, especially on phones.
export function CreatePost({ spaceSlugs, fixed }: { spaceSlugs: string[]; fixed?: boolean }) {
  const { user } = useAuth()
  const { addPost } = useFeed()
  const [open, setOpen] = useState(false)
  const [space, setSpace] = useState(spaceSlugs[0] ?? '')
  const [type, setType] = useState<PostType>('Question')
  const [title, setTitle] = useState(''); const [body, setBody] = useState('')
  const [err, setErr] = useState(''); const [done, setDone] = useState('')
  if (!user) return null
  if (!spaceSlugs.length) return <Card className="p-5 text-sm text-muted">Join a Coffee Space to start posting.</Card>
  if (!open) return (
    <div>
      {done && <p role="status" className="mb-2 text-sm font-medium">{done}</p>}
      <Button className="w-full sm:w-auto" onClick={() => { setDone(''); setOpen(true) }}>Start a conversation</Button>
    </div>
  )
  // Validates title (8+ chars) and details (20+ chars), blocks duplicate titles, then adds the post and collapses the form.
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim().length < 8) return setErr('Give your post a title of at least 8 characters.')
    if (body.trim().length < 20) return setErr('Add at least 20 characters of detail so people can help.')
    if (!addPost({ space, type, title: title.trim(), body: body.trim(), tags: [], author: user.name, role: user.role ?? 'Member' })) return setErr('You already posted this title. Try adding something new instead.')
    setTitle(''); setBody(''); setErr(''); setOpen(false)
    setDone(`Posted in ${coffeeSpaces.find((s) => s.slug === space)?.name}. It is now at the top of the feed.`)
  }
  return (
    <Card className="p-5">
      <form onSubmit={submit} noValidate className="space-y-3">
        <h2 className="text-lg font-semibold">Start a conversation</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {!fixed && <label className="text-sm font-medium">Space<select className={`${fieldBase} mt-1.5 border-border`} value={space} onChange={(e) => setSpace(e.target.value)}>{coffeeSpaces.filter((s) => spaceSlugs.includes(s.slug)).map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</select></label>}
          <label className="text-sm font-medium">Post type<select className={`${fieldBase} mt-1.5 border-border`} value={type} onChange={(e) => setType(e.target.value as PostType)}>{postTypes.map((t) => <option key={t}>{t}</option>)}</select></label>
        </div>
        <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <label className="block text-sm font-medium">Details<textarea rows={3} className={`${fieldBase} mt-1.5 h-auto border-border py-2`} value={body} onChange={(e) => setBody(e.target.value)} /></label>
        <p role="alert" className="min-h-5 text-sm font-medium">{err}</p>
        <div className="flex gap-2"><Button type="submit">Post</Button><Button variant="ghost" onClick={() => { setOpen(false); setErr('') }}>Cancel</Button></div>
      </form>
    </Card>
  )
}
