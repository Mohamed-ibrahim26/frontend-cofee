import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { seedComments, seedPosts, type Comment, type Post } from '../../data/mock/posts'
import { useAuth } from '../auth/AuthContext'
import { useProgress } from '../progress/ProgressContext'

export const DEMO_AUTHOR = 'Sample member (demo)'

// Everything the user created or changed. Saved in this browser, one copy per account.
// This is prototype storage only; a backend would replace the load/save lines below.
// `acceptedAt` records when each reply was accepted so weekly rankings can count it in the right week.
interface Store { posts: Post[]; comments: Comment[]; marked: string[]; accepted: string[]; acceptedAt: Record<string, number>; saved: string[] }
const EMPTY: Store = { posts: [], comments: [], marked: [], accepted: [], acceptedAt: {}, saved: [] }

interface Feed {
  posts: Post[]; comments: Comment[]; marked: Set<string>; accepted: Set<string>; acceptedAt: Record<string, number>; saved: Set<string>
  addPost: (p: Omit<Post, 'id' | 'helpful'>) => boolean
  addComment: (postId: string, body: string, parentId?: string) => boolean
  addDemoReply: (postId: string) => void
  toggleHelpful: (id: string) => void
  toggleSaved: (id: string) => void
  acceptComment: (id: string) => void
}
const Ctx = createContext<Feed | null>(null)
export const useFeed = () => { const c = useContext(Ctx); if (!c) throw new Error('useFeed outside FeedProvider'); return c }

export function FeedProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const { award, notify } = useProgress()
  const key = `cc-demo-feed-${user?.email}`
  const [s, setS] = useState<Store>(() => { try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(key) ?? '{}') } } catch { return EMPTY } })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(s)) } catch { /* storage unavailable */ } }, [key, s])

  // Sample data plus whatever this account added. Helpful counts include this account's own mark.
  const marked = new Set(s.marked), accepted = new Set(s.accepted)
  const posts = [...s.posts, ...seedPosts.map((p) => ({ ...p, helpful: p.helpful + (marked.has(p.id) ? 1 : 0) }))]
  const comments = [...seedComments, ...s.comments]

  // XP rules: a new post earns 5 XP (max 3 posts per day); a reply of 30+ characters earns 3 XP (max 5 per day). Duplicates earn nothing.
  const addPost: Feed['addPost'] = (p) => {
    if (posts.some((x) => x.author === p.author && x.title.toLowerCase() === p.title.toLowerCase())) return false
    setS((c) => ({ ...c, posts: [{ ...p, id: `u${Date.now()}`, helpful: 0 }, ...c.posts] }))
    award(`post:${p.title.toLowerCase()}`, `Posted "${p.title}" in a Coffee Space`, 5, 3)
    return true
  }
  const addComment: Feed['addComment'] = (postId, body, parentId) => {
    if (!user || comments.some((c) => c.postId === postId && c.author === user.name && c.body === body)) return false
    setS((c) => ({ ...c, comments: [...c.comments, { id: `k${Date.now()}`, postId, parentId, author: user.name, body }] }))
    if (body.length >= 30) award(`comment:${postId}:${body}`, 'Posted a substantive reply', 3, 5)
    return true
  }
  // Prototype aid: there are no other real users, so this adds ONE clearly labelled sample reply to your own post.
  const addDemoReply: Feed['addDemoReply'] = (postId) => {
    if (comments.some((c) => c.postId === postId && c.author === DEMO_AUTHOR)) return
    setS((c) => ({ ...c, comments: [...c.comments, { id: `d${Date.now()}`, postId, author: DEMO_AUTHOR, body: 'Demo reply: describe who has this problem and how you know, then test it with five of them this week.' }] }))
    notify(`demo-${postId}`, `${DEMO_AUTHOR} replied to your post.`)
  }
  // You cannot mark your own post helpful (ids starting with "u" are posts created by this account).
  const flip = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
  const toggleHelpful = (id: string) => { if (!id.startsWith('u')) setS((c) => ({ ...c, marked: flip(c.marked, id) })) }
  const toggleSaved = (id: string) => setS((c) => ({ ...c, saved: flip(c.saved, id) }))
  const acceptComment = (id: string) => setS((c) => (c.accepted.includes(id) ? c : { ...c, accepted: [...c.accepted, id], acceptedAt: { ...c.acceptedAt, [id]: Date.now() } }))

  return <Ctx.Provider value={{ posts, comments, marked, accepted, acceptedAt: s.acceptedAt, saved: new Set(s.saved), addPost, addComment, addDemoReply, toggleHelpful, toggleSaved, acceptComment }}>{children}</Ctx.Provider>
}
