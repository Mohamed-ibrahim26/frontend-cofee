// Small helpers shared by filters, forms and search.

// Adds the value to a list if it is missing, removes it if it is already there.
export const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

// True when every word typed in the search box appears in at least one of the fields (case-insensitive).
export const matches = (query: string, ...fields: string[]) => {
  const text = fields.join(' ').toLowerCase()
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((w) => text.includes(w))
}

// "just now", "5 min ago", "3 h ago", "2 days ago" for a timestamp in milliseconds.
export const ago = (at: number) => {
  const min = Math.max(0, Math.round((Date.now() - at) / 60000))
  if (min < 1) return 'just now'
  if (min < 60) return `${min} min ago`
  return min < 1440 ? `${Math.round(min / 60)} h ago` : `${Math.round(min / 1440)} days ago`
}
