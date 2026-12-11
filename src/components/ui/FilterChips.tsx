import { Chip } from './Chip'

// Row of chips that filters a list by one value. "All" (or clicking the selected chip again) clears the filter.
export function FilterChips<T extends string>({ label, options, value, onChange, title }: { label: string; options: readonly T[]; value: T | null; onChange: (v: T | null) => void; title?: string }) {
  return (
    <div>
      {title && <p className="mb-2 text-sm font-medium">{title}</p>}
      <div className="flex flex-wrap gap-2" role="group" aria-label={`Filter by ${label}`}>
        <Chip label="All" selected={!value} onToggle={() => onChange(null)} />
        {options.map((o) => <Chip key={o} label={o} selected={value === o} onToggle={() => onChange(value === o ? null : o)} />)}
      </div>
    </div>
  )
}
