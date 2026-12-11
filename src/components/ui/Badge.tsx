import type { ReactNode } from 'react'

type Tone = 'neutral' | 'xp' | 'success'
// Colour styles for each badge tone: neutral (plain), xp (caramel highlight), success (sage green).
const tones: Record<Tone, string> = {
  neutral: 'border border-border bg-background text-text',
  xp: 'bg-secondary/35 text-text',
  success: 'bg-success/30 text-text',
}

// Small rounded label used for tags, post types and XP amounts.
export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>
}
