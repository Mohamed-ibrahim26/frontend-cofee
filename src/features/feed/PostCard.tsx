import { Link } from 'react-router-dom'
import { Badge, Button, Card } from '../../components/ui'
import { coffeeSpaces } from '../../data/spaces'
import type { Post } from '../../data/mock/posts'
import { useFeed } from './FeedContext'

// One post in a feed: space link, type, title (links to the detail page), text, tags, Helpful button and reply count.
export function PostCard({ post }: { post: Post }) {
  const { marked, toggleHelpful, comments, saved, toggleSaved } = useFeed()
  const count = comments.filter((c) => c.postId === post.id).length
  const space = coffeeSpaces.find((s) => s.slug === post.space)
  const on = marked.has(post.id)
  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Link to={`/app/spaces/${post.space}`} className="font-medium text-primary hover:underline">{space?.name}</Link>
        <Badge>{post.type}</Badge>
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-snug"><Link to={`/app/posts/${post.id}`} className="hover:underline">{post.title}</Link></h3>
      <p className="mt-1 text-sm text-muted">{post.author} · {post.role}</p>
      <p className="mt-3 text-[15px]">{post.body}</p>
      <ul className="mt-3 flex flex-wrap gap-2">{post.tags.map((t) => <li key={t}><Badge>#{t}</Badge></li>)}</ul>
      <div className="mt-4 flex items-center gap-3">{post.id.startsWith('u') ? <span className="text-sm text-muted">Your post</span> : <Button variant={on ? 'secondary' : 'ghost'} aria-pressed={on} onClick={() => toggleHelpful(post.id)}>{on ? 'Marked helpful' : 'Helpful'} · {post.helpful}</Button>}<Button variant="ghost" aria-pressed={saved.has(post.id)} onClick={() => toggleSaved(post.id)}>{saved.has(post.id) ? 'Saved' : 'Save'}</Button><Link to={`/app/posts/${post.id}`} className="text-sm font-medium text-primary hover:underline">{count} {count === 1 ? 'reply' : 'replies'}</Link></div>
    </Card>
  )
}
