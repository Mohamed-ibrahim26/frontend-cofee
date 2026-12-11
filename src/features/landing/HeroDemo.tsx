import { useState } from 'react'
import { Badge, Button, Card, XPBar } from '../../components/ui'

// Demo numbers for the landing page card (not real data).
const BASE_XP = 340
const HELPFUL_XP = 10

/** Frontend demo only: local state, no backend, no real XP. */
// Interactive demo on the landing page: clicking 'Mark as helpful' raises the XP bar.
export function HeroDemo() {
  const [helpful, setHelpful] = useState(false)
  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <Badge>Advice Coffee</Badge>
        <span className="text-xs text-muted">Demo, sample content</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug">How did you price your first paid pilot?</h3>
      <p className="mt-2 text-sm text-muted">Sample founder asks: we have three clinics interested and no pricing history. Where did you start?</p>
      <div className="mt-4 rounded-control border border-border bg-background p-3 text-sm">
        <p className="font-medium">Sample mentor</p>
        <p className="mt-1 text-muted">Charge for the outcome you measure, not the hours you spend. Start at a price that makes you slightly nervous.</p>
        <div className="mt-3 flex items-center gap-3">
          <Button size="md" variant={helpful ? 'secondary' : 'ghost'} aria-pressed={helpful} onClick={() => setHelpful((h) => !h)}>
            {helpful ? 'Marked helpful' : 'Mark as helpful'}
          </Button>
          {helpful && <Badge tone="xp">+{HELPFUL_XP} XP to the mentor</Badge>}
        </div>
      </div>
      <div className="mt-5"><XPBar level={3} xp={BASE_XP + (helpful ? HELPFUL_XP : 0)} nextLevelXp={400} /></div>
    </Card>
  )
}
