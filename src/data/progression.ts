// Rules for levels, quests and time periods. Everything here is plain data or small pure functions.

// Total XP needed to reach level n: 0, 100, 250, 450, 700... (each level needs 50 XP more than the one before).
const threshold = (n: number) => 25 * (n - 1) * (n + 2)
// Level for a given XP total, plus the XP earned inside the current level and the XP the whole level needs.
export const levelFor = (xp: number) => {
  let level = 1
  while (xp >= threshold(level + 1)) level++
  return { level, into: xp - threshold(level), need: threshold(level + 1) - threshold(level) }
}

// Local-time helpers. A day starts at midnight; a week starts on Monday at midnight.
export const dayStart = (ms: number) => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime() }
export const weekStart = (ms: number) => { const d = new Date(dayStart(ms)); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime() }
export const dayKey = (ms: number) => new Date(dayStart(ms)).toDateString()

export type Period = 'daily' | 'weekly'
export const periodStart = (p: Period, now = Date.now()) => (p === 'daily' ? dayStart(now) : weekStart(now))
// Identifies the current day or week, so each quest can be rewarded once per period.
export const periodKey = (p: Period, now = Date.now()) => (p === 'daily' ? dayKey(now) : `week of ${dayKey(weekStart(now))}`)

// A quest counts rewarded actions of one `type` (the first part of an XP key, e.g. "post" in "post:My title") inside the current period.
export interface Quest { id: string; period: Period; type: string; target: number; reward: number; title: string; hint: string }
export const quests: Quest[] = [
  { id: 'd-post', period: 'daily', type: 'post', target: 1, reward: 5, title: 'Start a conversation', hint: 'Publish a post in a Coffee Space' },
  { id: 'd-reply', period: 'daily', type: 'comment', target: 2, reward: 5, title: 'Help someone', hint: 'Write 2 substantive replies (30+ characters)' },
  { id: 'd-room', period: 'daily', type: 'msg', target: 1, reward: 3, title: 'Join a discussion', hint: 'Write a substantive message in a room, idea or event' },
  { id: 'w-posts', period: 'weekly', type: 'post', target: 3, reward: 15, title: 'Keep the conversation going', hint: 'Publish 3 posts this week' },
  { id: 'w-steps', period: 'weekly', type: 'step', target: 3, reward: 15, title: 'Make progress', hint: 'Complete 3 challenge steps this week' },
  { id: 'w-idea', period: 'weekly', type: 'idea', target: 1, reward: 10, title: 'Share an idea', hint: 'Share an idea in an Idea room' },
]
