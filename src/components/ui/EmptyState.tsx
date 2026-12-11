import type { ReactNode } from 'react'
import { Card } from './Card'

// Message box shown when a list has nothing to display.
export function EmptyState({ children }: { children: ReactNode }) {
  return <Card className="p-8 text-center text-muted">{children}</Card>
}
