// FICTIONAL SAMPLE DATA for Coffee World. Member ids come from data/mock/network.ts.
// Dates are defined relative to "now" so the sample schedule always has upcoming, live and finished items.
const HOUR = 3600000, DAY = 24 * HOUR, NOW = Date.now()

export type RoomKind = 'Topic' | 'Idea' | 'Challenge'
// `count` = sample members currently in the room (the logged-in person is added on top when joined).
// Challenges also have a schedule, a number of steps and how many sample members finished every step.
export interface Room {
  id: string; kind: RoomKind; name: string; category: string; description: string; capacity: number; count: number; memberIds: string[]
  startOffsetDays?: number; durationDays?: number; steps?: number; finishers?: number
}
export const rooms: Room[] = [
  { id: 'ai-room', kind: 'Topic', name: 'AI Room', category: 'AI', description: 'Using AI in products: costs, quality, and what actually works.', capacity: 40, count: 28, memberIds: ['engineer-i', 'founder-j', 'engineer-l'] },
  { id: 'startups-room', kind: 'Topic', name: 'Startups Room', category: 'Startups', description: 'Early-stage building: validation, first customers and lessons learned.', capacity: 40, count: 35, memberIds: ['founder-a', 'entrepreneur-b', 'mentor-k'] },
  { id: 'marketing-room', kind: 'Topic', name: 'Marketing Room', category: 'Marketing', description: 'Branding, acquisition channels and honest numbers.', capacity: 30, count: 19, memberIds: ['marketer-g', 'entrepreneur-f', 'founder-e'] },
  { id: 'investment-room', kind: 'Topic', name: 'Investment Room', category: 'Investment', description: 'Pitch decks, funding rounds and investor questions.', capacity: 12, count: 12, memberIds: ['investor-h', 'founder-a', 'mentor-d'] },
  { id: 'technology-room', kind: 'Topic', name: 'Technology Room', category: 'Technology', description: 'Architecture, tooling and technical hiring for small teams.', capacity: 40, count: 24, memberIds: ['engineer-i', 'engineer-l', 'founder-j'] },
  { id: 'business-room', kind: 'Topic', name: 'Business Room', category: 'Business', description: 'Operations, partnerships and running the business side.', capacity: 30, count: 17, memberIds: ['mentor-d', 'founder-c', 'marketer-g'] },
  { id: 'idea-health', kind: 'Idea', name: 'Health Ideas Lab', category: 'Health', description: 'Share health-related startup ideas and get honest feedback.', capacity: 25, count: 14, memberIds: ['entrepreneur-b', 'founder-e'] },
  { id: 'idea-campus', kind: 'Idea', name: 'Campus Ideas Lab', category: 'Education', description: 'Ideas for students and universities, tested with real questions.', capacity: 25, count: 9, memberIds: ['entrepreneur-f', 'marketer-g'] },
  { id: 'challenge-customers', kind: 'Challenge', name: 'First 10 Customers', category: 'Growth', description: 'Talk to and sign up ten real customers in three weeks. Check in as you complete each step.', capacity: 60, count: 41, memberIds: ['founder-a', 'founder-e', 'marketer-g'], startOffsetDays: -9, durationDays: 21, steps: 5, finishers: 12 },
  { id: 'challenge-pitch', kind: 'Challenge', name: '60-Second Pitch Week', category: 'Pitching', description: 'Write, rehearse and share a one-minute pitch, then get feedback from other members.', capacity: 50, count: 18, memberIds: ['investor-h', 'founder-c'], startOffsetDays: 6, durationDays: 7, steps: 4, finishers: 0 },
  { id: 'challenge-mvp', kind: 'Challenge', name: 'Ship an MVP in 4 Weeks', category: 'Building', description: 'A four-week build sprint from idea to first usable version.', capacity: 40, count: 33, memberIds: ['engineer-i', 'founder-j'], startOffsetDays: -40, durationDays: 28, steps: 6, finishers: 19 },
]

export type RoomState = 'Joined' | 'Full' | 'Available'
export const roomState = (r: Room, joined: boolean): RoomState => (joined ? 'Joined' : r.count >= r.capacity ? 'Full' : 'Available')

export type ChallengeStatus = 'Upcoming' | 'Active' | 'Completed'
export const challengeTimes = (r: Room) => { const start = NOW + (r.startOffsetDays ?? 0) * DAY; return { start, end: start + (r.durationDays ?? 0) * DAY } }
export const challengeStatus = (r: Room): ChallengeStatus => { const { start, end } = challengeTimes(r); return NOW < start ? 'Upcoming' : NOW < end ? 'Active' : 'Completed' }

export interface WorldEvent { id: string; title: string; description: string; organizerId: string; startOffsetHours: number; durationHours: number; capacity: number; count: number; memberIds: string[] }
export const events: WorldEvent[] = [
  { id: 'live-pricing', title: 'Live Q&A: Pricing your first pilot', description: 'Bring your pricing questions. We walk through real pilot pricing examples and common mistakes.', organizerId: 'mentor-k', startOffsetHours: -0.5, durationHours: 1.5, capacity: 50, count: 22, memberIds: ['founder-e', 'entrepreneur-b', 'founder-a'] },
  { id: 'pitch-night', title: 'Pitch Practice Night', description: 'Rehearse a three-minute pitch in small groups and get structured feedback.', organizerId: 'investor-h', startOffsetHours: 50, durationHours: 2, capacity: 20, count: 14, memberIds: ['founder-c', 'founder-j'] },
  { id: 'cofounder-chat', title: 'Founder Coffee Chat: Finding a Co-founder', description: 'An informal conversation about where to look, what to ask and how to split responsibilities.', organizerId: 'mentor-d', startOffsetHours: 120, durationHours: 1, capacity: 30, count: 11, memberIds: ['founder-c', 'entrepreneur-f'] },
  { id: 'investor-hours', title: 'Investor Office Hours', description: 'Short one-to-many Q&A with an early-stage investor about traction and deck structure.', organizerId: 'investor-h', startOffsetHours: 26, durationHours: 1, capacity: 10, count: 10, memberIds: ['founder-a', 'founder-e'] },
  { id: 'past-interviews', title: 'Intro to Customer Interviews', description: 'How to run your first ten customer interviews and what to do with the answers.', organizerId: 'mentor-k', startOffsetHours: -72, durationHours: 1.5, capacity: 40, count: 33, memberIds: ['entrepreneur-b', 'founder-e'] },
  { id: 'past-ai-cost', title: 'AI Cost Control Workshop', description: 'Caching, batching and model choice to keep AI features affordable.', organizerId: 'engineer-l', startOffsetHours: -240, durationHours: 2, capacity: 30, count: 26, memberIds: ['founder-j', 'engineer-i'] },
]
export const eventTimes = (e: WorldEvent) => { const start = NOW + e.startOffsetHours * HOUR; return { start, end: start + e.durationHours * HOUR } }
export type EventState = 'Upcoming' | 'Live' | 'Completed'
export const eventState = (e: WorldEvent): EventState => { const { start, end } = eventTimes(e); return NOW < start ? 'Upcoming' : NOW < end ? 'Live' : 'Completed' }
export const formatWhen = (ms: number) => new Date(ms).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })

// A message in a room, an idea's feedback thread or an event. `thread` is the room, idea or event id; `authorId` is a member id or "me".
export interface Message { id: string; thread: string; authorId: string; text: string; at: number }
const msg = (thread: string, authorId: string, text: string, minAgo: number): Message => ({ id: `s-${thread}-${authorId}-${minAgo}`, thread, authorId, text, at: NOW - minAgo * 60000 })
export const seedMessages: Message[] = [
  msg('ai-room', 'engineer-i', 'We cache repeated prompts and it cut our costs by a third.', 180),
  msg('ai-room', 'founder-j', 'Did batching change answer quality for you?', 95),
  msg('startups-room', 'mentor-k', 'Before building, can you name five people who have this problem today?', 300),
  msg('marketing-room', 'marketer-g', 'Cold email beat paid ads for our first 50 customers. Happy to share the template structure.', 420),
  msg('investment-room', 'investor-h', 'For pre-seed I look at repeat usage before revenue.', 600),
  msg('technology-room', 'engineer-l', 'Monolith until a team boundary forces a split.', 240),
  msg('business-room', 'mentor-d', 'Put the equity split in writing before the first line of code.', 700),
  msg('challenge-customers', 'founder-e', 'Step 2 done: five interviews booked for this week.', 150),
  msg('challenge-mvp', 'engineer-i', 'We shipped on day 26. Cutting scope on week 2 saved us.', 14400),
  msg('i1', 'founder-e', 'Would clinics pay monthly, or per appointment?', 200),
  msg('i2', 'marketer-g', 'Student groups work best when someone owns the first meeting.', 330),
  msg('live-pricing', 'mentor-k', 'Welcome everyone. Start by telling me who your first customer would be.', 25),
  msg('live-pricing', 'founder-e', 'Three clinics. I am unsure whether to charge per month or per pilot.', 20),
  msg('live-pricing', 'mentor-k', 'Per pilot, with a clear outcome you both agree on.', 17),
]

// Ideas shared in the Idea rooms (`authorId` "me" = the logged-in account).
export interface Idea { id: string; roomId: string; authorId: string; title: string; body: string }
export const seedIdeas: Idea[] = [
  { id: 'i1', roomId: 'idea-health', authorId: 'entrepreneur-b', title: 'Appointment reminders by chat for small clinics', body: 'Clinics lose income to no-shows. A simple reminder flow over chat apps could cut that without new hardware.' },
  { id: 'i2', roomId: 'idea-campus', authorId: 'entrepreneur-f', title: 'Peer study groups matched by exam date', body: 'Match students into groups of four who sit the same exam, with a weekly shared plan.' },
]
