// Thin progress track with a Caramel fill. Used for XP and for challenge progress.
export function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className="h-2.5 overflow-hidden rounded-full bg-border">
      <div className="h-full rounded-full bg-secondary transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
    </div>
  )
}
