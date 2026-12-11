import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, Card, Chip, EmptyState, FilterChips } from '../components/ui'
import { coffeeSpaces } from '../data/spaces'
import { memberCounts, postTypes, type Post, type PostType } from '../data/mock/posts'
import { useAuth } from '../features/auth/AuthContext'
import { CreatePost } from '../features/feed/CreatePost'
import { useFeed } from '../features/feed/FeedContext'
import { PostCard } from '../features/feed/PostCard'
import NotFound from './NotFound'

// Shows posts, or an empty-state message when there are none.
function List({ posts, empty }: { posts: Post[]; empty: string }) {
  return posts.length ? <div className="space-y-4">{posts.map((p) => <PostCard key={p.id} post={p} />)}</div> : <EmptyState>{empty}</EmptyState>
}

// Home feed (/app): posts only from spaces the person joined.
export function MainFeed() {
  const { user } = useAuth(); const { posts } = useFeed(); const [type, setType] = useState<PostType | null>(null)
  const mine = user?.spaces ?? []
  return <>
    <h1 className="text-2xl font-semibold">Your Coffee Corner</h1>
    <p className="-mt-2 text-sm text-muted">Highlights from the spaces you've joined. Each space keeps its own full feed.</p>
    <CreatePost spaceSlugs={mine} />
    <FilterChips label="post type" options={postTypes} value={type} onChange={setType} />
    <List posts={posts.filter((p) => mine.includes(p.space) && (!type || p.type === type))} empty="Nothing here yet. Join a space or change the filter." />
  </>
}

// All six spaces (/app/spaces) with Join/Leave.
export function SpacesDiscovery() {
  const { user, save } = useAuth()
  const joined = user?.spaces ?? []
  return <>
    <h1 className="text-2xl font-semibold">Coffee Spaces</h1>
    <div className="grid gap-4 sm:grid-cols-2">{coffeeSpaces.map((s) => {
      const on = joined.includes(s.slug)
      return <Card key={s.slug} className="flex flex-col p-5">
        <Link to={`/app/spaces/${s.slug}`} className="font-heading text-lg font-semibold hover:underline">{s.name}</Link>
        <p className="mt-1 flex-1 text-sm text-muted">{s.tagline}</p>
        <p className="mt-3 text-xs text-muted">{memberCounts[s.slug] + (on ? 1 : 0)} members (sample)</p>
        <Button className="mt-3" variant={on ? 'ghost' : 'primary'} onClick={() => save({ spaces: on ? joined.filter((x) => x !== s.slug) : [...joined, s.slug] })}>{on ? 'Leave' : 'Join'}</Button></Card>
    })}</div></>
}

// Independent feed of one space (/app/spaces/:slug) with filters, top contributors and post form.
export function SpaceFeed() {
  const { slug } = useParams(); const { user, save } = useAuth(); const { posts, comments } = useFeed(); const [type, setType] = useState<PostType | null>(null); const [tag, setTag] = useState<string | null>(null)
  const space = coffeeSpaces.find((s) => s.slug === slug)
  if (!space || !user) return <NotFound />
  const on = user.spaces.includes(space.slug)
  // Only posts that belong to this space.
  const inSpace = posts.filter((p) => p.space === space.slug)
  const tags = [...new Set(inSpace.flatMap((p) => p.tags))]
  // Top 3 authors by total helpful marks in this space.
  const top = Object.entries(inSpace.reduce<Record<string, number>>((m, p) => ({ ...m, [p.author]: (m[p.author] ?? 0) + p.helpful }), {})).sort((a, b) => b[1] - a[1]).slice(0, 3)
  // Trending = this space's own posts ranked by helpful marks plus twice the number of replies. Other spaces are never mixed in.
  const replies = (id: string) => comments.filter((c) => c.postId === id).length
  const trending = [...inSpace].sort((a, b) => b.helpful + 2 * replies(b.id) - (a.helpful + 2 * replies(a.id))).slice(0, 3)
  const list = inSpace.filter((p) => (!type || p.type === type) && (!tag || p.tags.includes(tag)))
  return <>
    <Card className="p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h1 className="text-2xl font-semibold">{space.name}</h1><p className="mt-1 max-w-prose text-muted">{space.description}</p>
          <p className="mt-2 text-xs text-muted">{memberCounts[space.slug] + (on ? 1 : 0)} members (sample)</p></div>
        <Button variant={on ? 'ghost' : 'primary'} onClick={() => save({ spaces: on ? user.spaces.filter((x) => x !== space.slug) : [...user.spaces, space.slug] })}>{on ? 'Leave space' : 'Join space'}</Button>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">{space.categories.map((c) => <li key={c}><Badge>{c}</Badge></li>)}</ul>
    </Card>
    {on ? <CreatePost spaceSlugs={[space.slug]} fixed /> : <Card className="p-4 text-sm text-muted">Join this space to post in it.</Card>}
    <FilterChips label="post type" options={postTypes} value={type} onChange={setType} />
    {tags.length > 0 && <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">{tags.map((t) => <Chip key={t} label={`#${t}`} selected={tag === t} onToggle={() => setTag(tag === t ? null : t)} />)}</div>}
    {trending.length > 0 && <Card className="p-4"><h2 className="font-heading font-semibold">Trending in {space.name}</h2>
      <ol className="mt-2 space-y-1.5 text-sm">{trending.map((p) => <li key={p.id}><Link className="font-medium text-primary hover:underline" to={`/app/posts/${p.id}`}>{p.title}</Link> <span className="text-muted">· {p.helpful} helpful · {replies(p.id)} replies</span></li>)}</ol></Card>}
    <Card className="p-4 text-sm"><span className="font-medium">Top contributors:</span> {top.map(([n, h]) => `${n} (${h} helpful)`).join(', ')}</Card>
    <List posts={list} empty="No posts match this filter yet." />
  </>
}

// Saved posts (/app/saved). Saved ids that no longer match a post are reported and can be removed, so the page never breaks.
export function SavedPosts() {
  const { posts, saved, toggleSaved } = useFeed()
  const missing = [...saved].filter((id) => !posts.some((p) => p.id === id))
  return <>
    <h1 className="text-2xl font-semibold">Saved posts</h1>
    {missing.length > 0 && <Card className="p-4 text-sm"><p>{missing.length} saved {missing.length === 1 ? 'post is' : 'posts are'} no longer available.</p><Button className="mt-2" variant="ghost" onClick={() => missing.forEach(toggleSaved)}>Remove unavailable</Button></Card>}
    <List posts={posts.filter((p) => saved.has(p.id))} empty="You have not saved any posts yet. Use Save on a post to keep it here." />
  </>
}
