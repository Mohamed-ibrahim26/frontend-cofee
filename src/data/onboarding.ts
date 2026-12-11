// Choices shown during onboarding.
export type Role = 'Founder' | 'Entrepreneur' | 'Mentor' | 'Investor' | 'Business Enthusiast'
// Roles a person can pick in step 1.
export const roles: { name: Role; blurb: string }[] = [
  { name: 'Founder', blurb: 'Building a company right now' },
  { name: 'Entrepreneur', blurb: 'Exploring ideas and ventures' },
  { name: 'Mentor', blurb: 'Sharing experience with others' },
  { name: 'Investor', blurb: 'Looking for promising teams' },
  { name: 'Business Enthusiast', blurb: 'Learning and connecting' },
]
// Skills/interests offered in step 3.
export const skillOptions = ['Product', 'Software engineering', 'AI and data', 'Design', 'Marketing', 'Sales', 'Fundraising', 'Finance', 'Operations', 'Legal', 'Community', 'Hiring']
