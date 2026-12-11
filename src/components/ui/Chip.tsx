// Pill-shaped toggle button used for filters and multi-select choices. `selected` controls the filled look.
export function Chip({ label, selected, onToggle }: { label: string; selected: boolean; onToggle: () => void }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onToggle}
      className={`min-h-10 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${selected ? 'border-primary bg-primary text-surface' : 'border-border bg-surface hover:border-primary'}`}>
      {label}
    </button>
  )
}
