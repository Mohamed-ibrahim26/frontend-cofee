import { useState } from 'react'
import { Badge, Button, Card, Chip, ProgressBar, XPBar } from '../components/ui'
import { sampleLeaders } from '../data/mock/posts'
import { quests, weekStart, type Period } from '../data/progression'
import { useAuth } from '../features/auth/AuthContext'
import { useFeed } from '../features/feed/FeedContext'
import { useProgress } from '../features/progress/ProgressContext'
import { ago } from '../utils/lists'

const periods: { id: Period; title: string; resets: string }[] = [
  { id: 'daily', title: 'Daily quests', resets: 'Reset at midnight' },
  { id: 'weekly', title: 'Weekly quests', resets: 'Reset every Monday' },
]

// Progress page (/app/progress): level, reputation, quests, badges, leaderboards and XP history. Point values are illustrative.
export default function Progress() {
  const { user } = useAuth()
  const { posts, comments, accepted, acceptedAt } = useFeed()
  const { xp, weeklyXp, level, events, questProgress, isClaimed, claim } = useProgress()
  const [board, setBoard] = useState<'Weekly' | 'Global'>('Weekly')
  const me = user?.name ?? ''
  const myPosts = posts.filter((p) => p.author === me).length, myReplies = comments.filter((c) => c.author === me).length
  const badges = [
    { name: 'First brew', on: myPosts >= 1, how: 'Publish your first post' },
    { name: 'Helper', on: myReplies >= 1, how: 'Write your first reply' },
    { name: 'Regular', on: (user?.spaces.length ?? 0) >= 3, how: 'Join 3 Coffee Spaces' },
  ]
  // Accepted answers give their author 20 XP. Only sample members can receive it here (you cannot accept your own replies).
  // The weekly board only counts answers accepted since Monday; the global board counts all of them.
  const since = board === 'Weekly' ? weekStart(Date.now()) : 0
  const bonus: Record<string, number> = {}
  comments.filter((c) => accepted.has(c.id) && (acceptedAt[c.id] ?? 0) >= since).forEach((c) => { bonus[c.author] = (bonus[c.author] ?? 0) + 20 })
  const rows = [
    ...sampleLeaders.map((l) => ({ name: l.name, xp: (board === 'Weekly' ? l.weekly : l.xp) + (bonus[l.name] ?? 0), you: false })),
    ...Object.keys(bonus).filter((n) => !sampleLeaders.some((l) => l.name === n)).map((n) => ({ name: n, xp: bonus[n], you: false })),
    { name: me, xp: board === 'Weekly' ? weeklyXp : xp, you: true },
  ].sort((a, b) => b.xp - a.xp)
  return <>
    <h1 className="text-2xl font-semibold">Your progress</h1>
    <p className="-mt-2 text-sm text-muted">Sample point values. They show how rewards could work, not a final scoring policy.</p>
    <Card className="p-5">
      <XPBar level={level.level} xp={level.into} nextLevelXp={level.need} />
      <p className="mt-3 text-sm text-muted">{xp} XP total · {weeklyXp} XP this week · {level.need - level.into} XP to level {level.level + 1} · Coffee Coins wallet: {Math.floor(xp / 10)} (illustrative)</p>
    </Card>
    <Card className="p-5"><h2 className="font-heading font-semibold">Reputation</h2><p className="mt-1 text-sm text-muted">Separate from XP. It grows only when other members accept your advice or rate your answers as helpful, so posting more can't raise it. No reputation earned yet.</p></Card>
    {periods.map((p) => (
      <Card key={p.id} className="p-5">
        <div className="flex items-baseline justify-between gap-3"><h2 className="font-heading font-semibold">{p.title}</h2><span className="text-xs text-muted">{p.resets}</span></div>
        <ul className="mt-3 space-y-4 text-sm">{quests.filter((q) => q.period === p.id).map((q) => {
          const done = questProgress(q), claimed = isClaimed(q)
          return (
            <li key={q.id}>
              <div className="flex items-center justify-between gap-3">
                <span><span className="font-medium">{q.title}</span><br /><span className="text-muted">{q.hint} · +{q.reward} XP</span></span>
                {claimed ? <Badge tone="success">Claimed</Badge> : done >= q.target ? <Button onClick={() => claim(q)}>Claim +{q.reward} XP</Button> : <span className="text-muted">{done} of {q.target}</span>}
              </div>
              <div className="mt-2"><ProgressBar value={done} max={q.target} label={q.title} /></div>
            </li>)
        })}</ul>
      </Card>))}
    <Card className="p-5"><h2 className="font-heading font-semibold">Badges</h2><ul className="mt-3 grid gap-2 sm:grid-cols-3">{badges.map((b) => <li key={b.name} className={`rounded-control border p-3 text-sm ${b.on ? 'border-primary bg-surface' : 'border-border text-muted'}`}><span className="font-medium">{b.name}</span><br />{b.on ? 'Earned' : b.how}</li>)}</ul></Card>
    <Card className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading font-semibold">Leaderboard</h2>
        <div className="flex gap-2" role="group" aria-label="Leaderboard period"><Chip label="Weekly" selected={board === 'Weekly'} onToggle={() => setBoard('Weekly')} /><Chip label="Global" selected={board === 'Global'} onToggle={() => setBoard('Global')} /></div>
      </div>
      <p className="mt-1 text-xs text-muted">{board === 'Weekly' ? 'XP earned since Monday.' : 'Lifetime XP.'} Everyone except you is a fictional sample member.</p>
      <p className="mt-2 text-sm font-medium">Your rank: #{rows.findIndex((r) => r.you) + 1} of {rows.length}</p>
      <ol className="mt-3 space-y-1.5 text-sm">{rows.map((r, i) => (
        <li key={r.name} className={`flex justify-between rounded-control px-2 py-1.5 ${r.you ? 'bg-secondary/30 font-medium' : ''}`}><span>{i + 1}. {r.you ? `${r.name} (you)` : r.name}</span><span className={r.you ? '' : 'text-muted'}>{r.xp} XP</span></li>))}</ol>
    </Card>
    <Card className="p-5"><h2 className="font-heading font-semibold">XP history</h2>
      {events.length ? <ul className="mt-3 space-y-1.5 text-sm">{events.map((e) => <li key={e.key} className="flex justify-between gap-3"><span>{e.reason} <span className="text-muted">· {e.at ? ago(e.at) : 'before this update'}</span></span><Badge tone="xp">+{e.amount} XP</Badge></li>)}</ul> : <p className="mt-2 text-sm text-muted">No XP yet. Post, write a helpful reply or take part in Coffee World to earn your first points. Short, repeated or duplicate contributions earn nothing, and each type has a daily limit.</p>}</Card>
  </>
}
