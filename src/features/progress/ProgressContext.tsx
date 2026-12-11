import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { sampleNotifications } from '../../data/mock/posts'
import { dayKey, levelFor, periodKey, periodStart, weekStart, type Quest } from '../../data/progression'
import { Button, Card } from '../../components/ui'
import { useAuth } from '../auth/AuthContext'

export interface XPEvent { key: string; reason: string; amount: number; at: number }
export interface Notice { id: string; text: string; at: number; sample?: boolean }
interface Toast { id: number; text: string; level?: number }
interface Progress {
  xp: number; weeklyXp: number; level: ReturnType<typeof levelFor>; events: XPEvent[]
  award: (key: string, reason: string, amount: number, dailyCap?: number) => boolean
  questProgress: (q: Quest) => number; isClaimed: (q: Quest) => boolean; claim: (q: Quest) => void
  notices: Notice[]; read: Set<string>; unread: number; notify: (id: string, text: string) => void; markRead: (id: string) => void; markAllRead: () => void
  toast: Toast | null
}
const Ctx = createContext<Progress | null>(null)
export const useProgress = () => { const c = useContext(Ctx); if (!c) throw new Error('useProgress outside ProgressProvider'); return c }

// Starting notifications that are clearly samples (they are not caused by real activity).
const seedNotices: Notice[] = sampleNotifications.map((n, i) => ({ ...n, at: Date.now() - (i + 1) * 5 * 3600000, sample: true }))

// XP history, quest rewards and notifications for this account. Saved in this browser only (prototype storage).
interface Store { events: XPEvent[]; notices: Notice[]; read: string[] }

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const key = `cc-demo-progress-${user?.email}`
  const [s, setS] = useState<Store>(() => {
    const json = (k: string) => { try { return JSON.parse(localStorage.getItem(k) ?? 'null') } catch { return null } }
    // First run after the upgrade: keep XP earned before XP moved out of the feed store (those events have no date, so they count for lifetime XP only).
    const old = (json(`cc-demo-feed-${user?.email}`)?.xpEvents ?? []).map((e: XPEvent) => ({ ...e, at: e.at ?? 0 }))
    return { events: old, notices: [], read: [], ...json(key) }
  })
  const [toast, setToast] = useState<Toast | null>(null)
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(s)) } catch { /* storage unavailable */ } }, [key, s])
  // XP messages disappear after a few seconds; level-up messages stay until dismissed.
  useEffect(() => { if (!toast || toast.level) return; const t = setTimeout(() => setToast(null), 4500); return () => clearTimeout(t) }, [toast])

  const xp = s.events.reduce((t, e) => t + e.amount, 0)
  const weeklyXp = s.events.filter((e) => e.at >= weekStart(Date.now())).reduce((t, e) => t + e.amount, 0)
  const typeOf = (k: string) => k.split(':')[0]

  // Gives XP once per unique `key` (no duplicate rewards). `dailyCap` limits how many rewards of the same type can be earned per day.
  const award: Progress['award'] = (k, reason, amount, dailyCap) => {
    const today = dayKey(Date.now())
    const capped = dailyCap !== undefined && s.events.filter((e) => typeOf(e.key) === typeOf(k) && dayKey(e.at) === today).length >= dailyCap
    if (capped || s.events.some((e) => e.key === k)) return false
    const before = levelFor(xp).level, after = levelFor(xp + amount).level
    const now = Date.now()
    setS((c) => (c.events.some((e) => e.key === k) ? c : { ...c, events: [{ key: k, reason, amount, at: now }, ...c.events], notices: after > before ? [{ id: `level-${after}`, text: `You reached level ${after}.`, at: now }, ...c.notices] : c.notices }))
    setToast({ id: now, text: `+${amount} XP: ${reason}`, level: after > before ? after : undefined })
    return true
  }

  // Quest progress counts rewarded actions of the quest's type since the start of the current day or week, so it resets on its own.
  const questProgress = (q: Quest) => Math.min(q.target, s.events.filter((e) => typeOf(e.key) === q.type && e.at >= periodStart(q.period)).length)
  const claimKey = (q: Quest) => `quest:${q.id}:${periodKey(q.period)}`
  const isClaimed = (q: Quest) => s.events.some((e) => e.key === claimKey(q))
  const notify: Progress['notify'] = (id, text) => setS((c) => (c.notices.some((n) => n.id === id) ? c : { ...c, notices: [{ id, text, at: Date.now() }, ...c.notices] }))
  const claim = (q: Quest) => { if (questProgress(q) >= q.target && award(claimKey(q), `Completed quest: ${q.title}`, q.reward)) notify(`quest-${claimKey(q)}`, `Quest completed: ${q.title} (+${q.reward} XP).`) }

  const notices = [...s.notices, ...seedNotices].sort((a, b) => b.at - a.at)
  const read = new Set(s.read)
  const markRead = (id: string) => setS((c) => (c.read.includes(id) ? c : { ...c, read: [...c.read, id] }))
  const markAllRead = () => setS((c) => ({ ...c, read: [...c.notices, ...seedNotices].map((n) => n.id) }))

  return (
    <Ctx.Provider value={{ xp, weeklyXp, level: levelFor(xp), events: s.events, award, questProgress, isClaimed, claim, notices, read, unread: notices.filter((n) => !read.has(n.id)).length, notify, markRead, markAllRead, toast }}>
      {children}
      <ProgressToast onDismiss={() => setToast(null)} toast={toast} />
    </Ctx.Provider>
  )
}

// Small message at the bottom of the screen: XP earned, or a level-up that stays until dismissed.
function ProgressToast({ toast, onDismiss }: { toast: Toast | null; onDismiss: () => void }) {
  if (!toast) return null
  return (
    <div role="status" className="fixed inset-x-4 bottom-4 z-50 sm:left-auto sm:w-80">
      <Card className={`p-4 ${toast.level ? 'border-primary' : ''}`}>
        {toast.level && <p className="font-heading text-lg font-semibold">Level up! You reached level {toast.level}</p>}
        <p className="text-sm">{toast.text}</p>
        <Button className="mt-2" variant="ghost" onClick={onDismiss}>Dismiss</Button>
      </Card>
    </div>
  )
}
