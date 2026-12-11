// Shape of one Coffee Space. `slug` is used in URLs like /app/spaces/startup.
export interface CoffeeSpace {
  slug: string
  name: string
  tagline: string
  description: string
  categories: string[]
}

// Static product copy, not user data. Each space owns its feed and categories.
// The six independent Coffee Spaces. Edit text here to change names, taglines, descriptions and categories everywhere.
export const coffeeSpaces: CoffeeSpace[] = [
  { slug: 'startup', name: 'Startup Coffee', tagline: 'Test ideas and build in public',
    description: 'For founders to share ideas, validate them with peers and post progress on what they are building.',
    categories: ['Idea validation', 'Startup updates', 'Challenges', 'Launch feedback'] },
  { slug: 'partner', name: 'Partner Coffee', tagline: 'Find the people to build with',
    description: 'Look for co-founders and business partners, or offer your skills to a team that needs them.',
    categories: ['Co-founder search', 'Partnership offers', 'Skills available', 'Collaboration'] },
  { slug: 'advice', name: 'Advice Coffee', tagline: 'Practical answers from people who have done it',
    description: 'Ask a specific question and get practical advice from experienced founders and mentors.',
    categories: ['Questions', 'Advice requests', 'Mentor office hours', 'Lessons learned'] },
  { slug: 'marketing', name: 'Marketing Coffee', tagline: 'Win your first customers',
    description: 'Branding, social media, sales and customer acquisition for early-stage teams.',
    categories: ['Branding', 'Social media', 'Sales', 'Customer acquisition'] },
  { slug: 'investor', name: 'Investor Coffee', tagline: 'Funding conversations, done properly',
    description: 'Prepare pitch decks, understand funding options and talk with investors.',
    categories: ['Pitch decks', 'Funding rounds', 'Investor Q&A', 'Opportunities'] },
  { slug: 'tech', name: 'Tech Coffee', tagline: 'Build the product',
    description: 'Software, AI and product engineering, from picking a stack to shipping the first version.',
    categories: ['Product building', 'AI', 'Architecture', 'Technical hiring'] },
]
