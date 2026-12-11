import type { Role } from '../onboarding'

// FICTIONAL SAMPLE DATA. Member names match the sample authors in data/mock/posts.ts, so their
// profile activity comes from the same sample posts and replies. Nothing here is a real person or company.
export interface Member { id: string; name: string; role: Role; headline: string; skills: string[]; interests: string[]; experience: string }
// `interests` holds Coffee Space slugs (see data/spaces.ts).
export const members: Member[] = [
  { id: 'founder-a', name: 'Sample Founder A', role: 'Founder', headline: 'Running paid pilots for a freelancer invoicing tool', skills: ['Product', 'Sales', 'Fundraising'], interests: ['startup', 'investor'], experience: '6 years in business software' },
  { id: 'entrepreneur-b', name: 'Sample Entrepreneur B', role: 'Entrepreneur', headline: 'Exploring scheduling software for small clinics', skills: ['Product', 'Operations'], interests: ['startup', 'advice'], experience: '3 years in small business consulting' },
  { id: 'founder-c', name: 'Sample Founder C', role: 'Founder', headline: 'Logistics founder looking for a technical co-founder', skills: ['Operations', 'Sales', 'Hiring'], interests: ['partner', 'startup'], experience: '8 years in freight and logistics' },
  { id: 'mentor-d', name: 'Sample Mentor D', role: 'Mentor', headline: 'Helps early teams with equity and co-founder agreements', skills: ['Legal', 'Hiring', 'Fundraising'], interests: ['partner', 'advice'], experience: '15 years advising startups' },
  { id: 'founder-e', name: 'Sample Founder E', role: 'Founder', headline: 'Running first paid pilots with three clinics', skills: ['Product', 'Sales'], interests: ['advice', 'marketing'], experience: '4 years in health technology' },
  { id: 'entrepreneur-f', name: 'Sample Entrepreneur F', role: 'Entrepreneur', headline: 'Eight months into a two-founder student startup', skills: ['Marketing', 'Community'], interests: ['advice', 'partner'], experience: '2 years building side projects' },
  { id: 'marketer-g', name: 'Sample Marketer G', role: 'Business Enthusiast', headline: 'Growth and customer acquisition for early teams', skills: ['Marketing', 'Sales', 'Community'], interests: ['marketing', 'startup'], experience: '5 years in B2B marketing' },
  { id: 'investor-h', name: 'Sample Investor H', role: 'Investor', headline: 'Pre-seed investor who prefers traction over vanity metrics', skills: ['Finance', 'Fundraising'], interests: ['investor', 'startup'], experience: '10 years in early-stage investing' },
  { id: 'engineer-i', name: 'Sample Engineer I', role: 'Founder', headline: 'Technical founder, monolith first', skills: ['Software engineering', 'AI and data'], interests: ['tech', 'startup'], experience: '9 years in software engineering' },
  { id: 'founder-j', name: 'Sample Founder J', role: 'Founder', headline: 'Adding AI summaries without runaway costs', skills: ['AI and data', 'Product'], interests: ['tech', 'advice'], experience: '5 years in product management' },
  { id: 'mentor-k', name: 'Sample Mentor K', role: 'Mentor', headline: 'Pricing and first-customer advice', skills: ['Sales', 'Product', 'Finance'], interests: ['advice', 'startup'], experience: '12 years in B2B sales' },
  { id: 'engineer-l', name: 'Sample Engineer L', role: 'Mentor', headline: 'Pragmatic architecture advice for small teams', skills: ['Software engineering', 'Hiring'], interests: ['tech', 'advice'], experience: '14 years in software engineering' },
]

export const industries = ['Health', 'Logistics', 'Education', 'Fintech', 'AI'] as const
export const stages = ['Idea', 'MVP', 'Early traction', 'Revenue'] as const
export interface Startup { id: string; name: string; tagline: string; industry: (typeof industries)[number]; stage: (typeof stages)[number]; founderId: string; description: string }
export const startups: Startup[] = [
  { id: 'clinic-scheduler', name: 'Sample Clinic Scheduler', tagline: 'Appointments for small clinics', industry: 'Health', stage: 'Idea', founderId: 'entrepreneur-b', description: 'Replaces paper and chat-based booking for independent clinics. Still validating the problem with local clinics.' },
  { id: 'freight-match', name: 'Sample Freight Match', tagline: 'Match small loads with spare truck space', industry: 'Logistics', stage: 'Early traction', founderId: 'founder-c', description: 'Connects small shippers with carriers that have spare capacity. Two letters of intent signed; needs a technical lead.' },
  { id: 'pilot-pricing', name: 'Sample Pilot Pricing', tagline: 'Pricing guidance for first paid pilots', industry: 'Health', stage: 'MVP', founderId: 'founder-e', description: 'Helps health startups price their first pilots. Three clinics are in conversation.' },
  { id: 'ai-summaries', name: 'Sample Summary Assistant', tagline: 'AI summaries for busy teams', industry: 'AI', stage: 'MVP', founderId: 'founder-j', description: 'Summarises long discussion threads while keeping model costs predictable.' },
  { id: 'study-buddy', name: 'Sample Study Buddy', tagline: 'Peer study groups for university students', industry: 'Education', stage: 'Idea', founderId: 'entrepreneur-f', description: 'Matches students into small study groups. Looking for design and marketing help.' },
  { id: 'invoice-helper', name: 'Sample Invoice Helper', tagline: 'Simple invoicing for freelancers', industry: 'Fintech', stage: 'Revenue', founderId: 'founder-a', description: 'Invoicing and payment reminders for freelancers. Has paying customers and is exploring growth channels.' },
]

export const opportunityTypes = ['Co-founder', 'Business partner', 'Collaborator', 'Advisor'] as const
// `authorId` is a member id, or "me" for opportunities published by the logged-in account.
export interface Opportunity { id: string; title: string; type: (typeof opportunityTypes)[number]; authorId: string; startupId?: string; skills: string[]; description: string }
export const seedOpportunities: Opportunity[] = [
  { id: 'o1', title: 'Technical co-founder for a logistics marketplace', type: 'Co-founder', authorId: 'founder-c', startupId: 'freight-match', skills: ['Software engineering', 'Product'], description: 'Own the product and build the first version. The business side and two letters of intent are in place.' },
  { id: 'o2', title: 'Marketing partner for a student platform', type: 'Business partner', authorId: 'entrepreneur-f', startupId: 'study-buddy', skills: ['Marketing', 'Community'], description: 'Help plan the first campus launch and reach the first 100 students.' },
  { id: 'o3', title: 'Design collaborator for a clinic booking tool', type: 'Collaborator', authorId: 'entrepreneur-b', startupId: 'clinic-scheduler', skills: ['Design', 'Product'], description: 'Shape the booking flow together with feedback from real clinics.' },
  { id: 'o4', title: 'Pricing advisor for early pilots', type: 'Advisor', authorId: 'founder-e', startupId: 'pilot-pricing', skills: ['Sales', 'Finance'], description: 'A few hours a month reviewing pilot pricing and contracts.' },
  { id: 'o5', title: 'Backend engineer to keep AI costs under control', type: 'Collaborator', authorId: 'founder-j', startupId: 'ai-summaries', skills: ['AI and data', 'Software engineering'], description: 'Design caching and batching so summaries stay affordable as usage grows.' },
]
