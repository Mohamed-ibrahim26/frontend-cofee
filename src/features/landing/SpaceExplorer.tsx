import { useRef, useState, type KeyboardEvent } from 'react'
import { coffeeSpaces } from '../../data/spaces'
import { Badge, Card } from '../../components/ui'

// Tabs on the landing page to browse the six Coffee Spaces. Supports arrow keys.
export function SpaceExplorer() {
  // `active` = index of the selected space.
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const space = coffeeSpaces[active]

  // Arrow keys move to the next/previous tab.
  const onKey = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (active + step + coffeeSpaces.length) % coffeeSpaces.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid gap-5 md:grid-cols-[17rem_1fr]">
      <div role="tablist" aria-label="Coffee Spaces" aria-orientation="vertical" onKeyDown={onKey}
        className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
        {coffeeSpaces.map((s, i) => (
          <button key={s.slug} ref={(el) => { tabs.current[i] = el }} role="tab" id={`tab-${s.slug}`} aria-selected={i === active}
            aria-controls="space-panel" tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}
            className={`shrink-0 rounded-control border px-4 py-3 text-left text-sm font-medium transition-colors ${i === active ? 'border-primary bg-primary text-surface' : 'border-border bg-surface hover:border-primary'}`}>
            {s.name}
          </button>
        ))}
      </div>
      <Card className="p-6 sm:p-8">
        <div role="tabpanel" id="space-panel" aria-labelledby={`tab-${space.slug}`}>
          <h3 className="text-2xl font-semibold">{space.name}</h3>
          <p className="mt-1 font-medium text-primary">{space.tagline}</p>
          <p className="mt-4 max-w-prose text-muted">{space.description}</p>
          <p className="mt-6 text-sm font-medium">What people post here</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {space.categories.map((c) => <li key={c}><Badge>{c}</Badge></li>)}
          </ul>
          <p className="mt-6 text-sm text-muted">Each space has its own feed, members and trending discussions. The main feed only summarises them.</p>
        </div>
      </Card>
    </div>
  )
}
