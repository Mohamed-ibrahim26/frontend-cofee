// The six kinds of post people can create. Used by the create form and the filter chips.
export const postTypes = ['Question', 'Advice request', 'Idea', 'Discussion', 'Opportunity', 'Startup update'] as const
export type PostType = (typeof postTypes)[number]
// Shape of one post. `space` is the slug of its Coffee Space (see data/spaces.ts).
export interface Post { id: string; space: string; type: PostType; author: string; role: string; title: string; body: string; tags: string[]; helpful: number }

// FICTIONAL SAMPLE CONTENT. No real people, companies or activity.
// Sample member numbers for each space (not real).
export const memberCounts: Record<string, number> = { startup: 1240, partner: 860, advice: 2100, marketing: 970, investor: 540, tech: 1530 }

// Starting posts shown before anyone writes anything. Replace with an API call when a backend exists.
export const seedPosts: Post[] = [
  { id: 's1', space: 'startup', type: 'Startup update', author: 'Sample Founder A', role: 'Founder', title: 'We hit 20 paying pilots. Here is what changed.', body: 'Dropping the free trial and charging from day one doubled our conversations with serious buyers.', tags: ['pricing', 'validation'], helpful: 14 },
  { id: 's2', space: 'startup', type: 'Idea', author: 'Sample Entrepreneur B', role: 'Entrepreneur', title: 'A scheduling tool for small clinics: worth building?', body: 'Clinics I spoke to still use paper and WhatsApp. Is that a real problem or a nice-to-have?', tags: ['idea', 'healthcare'], helpful: 6 },
  { id: 'p1', space: 'partner', type: 'Opportunity', author: 'Sample Founder C', role: 'Founder', title: 'Looking for a technical co-founder (logistics)', body: 'Business side is covered with two signed letters of intent. I need someone to own the product.', tags: ['co-founder', 'logistics'], helpful: 9 },
  { id: 'p2', space: 'partner', type: 'Discussion', author: 'Sample Mentor D', role: 'Mentor', title: 'How do you split equity when one founder joins later?', body: 'Curious how teams handled vesting and cliffs for late joiners.', tags: ['equity'], helpful: 11 },
  { id: 'a1', space: 'advice', type: 'Question', author: 'Sample Founder E', role: 'Founder', title: 'How did you price your first paid pilot?', body: 'Three clinics are interested and I have no pricing history. Where did you start?', tags: ['pricing', 'pilot'], helpful: 22 },
  { id: 'a2', space: 'advice', type: 'Advice request', author: 'Sample Entrepreneur F', role: 'Entrepreneur', title: 'My co-founder wants to quit. What now?', body: 'We are 8 months in. How do I handle the conversation and the equity?', tags: ['equity', 'team'], helpful: 17 },
  { id: 'm1', space: 'marketing', type: 'Discussion', author: 'Sample Marketer G', role: 'Business Enthusiast', title: 'Which channel got you your first 100 customers?', body: 'We tried LinkedIn and cold email. Looking for honest numbers.', tags: ['acquisition', 'sales'], helpful: 13 },
  { id: 'i1', space: 'investor', type: 'Question', author: 'Sample Investor H', role: 'Investor', title: 'What belongs on the traction slide for a pre-seed deck?', body: 'I see too many vanity metrics. What would you show instead?', tags: ['pitch deck', 'traction'], helpful: 19 },
  { id: 't1', space: 'tech', type: 'Discussion', author: 'Sample Engineer I', role: 'Founder', title: 'Monolith first, or services from the start?', body: 'Team of three, six months to launch. I lean towards a monolith. Convince me otherwise.', tags: ['architecture'], helpful: 25 },
  { id: 't2', space: 'tech', type: 'Question', author: 'Sample Founder J', role: 'Founder', title: 'Where does an LLM feature actually earn its cost?', body: 'We want AI summaries but inference costs worry us.', tags: ['AI', 'pricing'], helpful: 8 },
]

// Shape of a reply. `parentId` is set when it answers another reply.
export interface Comment { id: string; postId: string; parentId?: string; author: string; body: string }
// Starting replies for a few posts.
export const seedComments: Comment[] = [
  { id: 'c1', postId: 'a1', author: 'Sample Mentor K', body: 'Charge for the outcome you measure, not the hours you spend. Start at a price that makes you slightly nervous.' },
  { id: 'c2', postId: 'a1', parentId: 'c1', author: 'Sample Founder E', body: 'That helps. Did you offer a discount for the first pilot?' },
  { id: 'c3', postId: 't1', author: 'Sample Engineer L', body: 'Monolith. Split it only when a team boundary forces you to.' },
]
// Fictional people shown on the leaderboard.
// Fictional leaderboard entries: `xp` is lifetime XP, `weekly` is XP earned this week.
export const sampleLeaders = [
  { name: 'Sample Mentor K', xp: 410, weekly: 90 }, { name: 'Sample Engineer L', xp: 365, weekly: 65 }, { name: 'Sample Investor H', xp: 290, weekly: 120 }, { name: 'Sample Founder A', xp: 215, weekly: 40 }, { name: 'Sample Marketer G', xp: 120, weekly: 75 },
]
// Fictional notifications shown on the notifications page.
export const sampleNotifications = [
  { id: 'n1', text: 'Sample Mentor K replied to a question in Advice Coffee.' },
  { id: 'n2', text: 'Your Coffee Spaces have 3 new trending discussions.' },
  { id: 'n3', text: 'Welcome to Coffee Corner. Complete your first quest to earn XP.' },
]
