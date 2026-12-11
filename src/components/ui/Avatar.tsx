// Round badge with the first letter of a name (no photos in the prototype). "Sample " is skipped so sample members get distinct letters.
export function Avatar({ name, size = 'md' }: { name: string; size?: 'md' | 'lg' }) {
  const letter = name.replace(/^Sample /, '').trim().charAt(0).toUpperCase() || '?'
  return <span aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-full bg-secondary font-heading font-semibold ${size === 'lg' ? 'h-14 w-14 text-xl' : 'h-11 w-11 text-lg'}`}>{letter}</span>
}
