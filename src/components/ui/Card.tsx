import type { HTMLAttributes } from 'react'

// White surface box with a border, rounded corners and a soft shadow. Wrap content in <Card> to get the standard panel look.
export function Card({ className = '', ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-card border border-border bg-surface shadow-soft ${className}`} {...rest} />
}
