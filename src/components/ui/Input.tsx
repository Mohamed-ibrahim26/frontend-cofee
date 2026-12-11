import { useId, type InputHTMLAttributes } from 'react'

// Look shared by every text field (also used by the selects and textarea in CreatePost).
export const fieldBase = 'h-11 w-full rounded-control border bg-surface px-3 text-sm transition-colors placeholder:text-muted hover:border-primary'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> { label: string; hint?: string; error?: string }

// Labelled text field with optional hint and error message. Used in every form.
export function Input({ label, hint, error, className = '', ...rest }: InputProps) {
  // Unique id that links the label, the input and the message for screen readers.
  const id = useId()
  // Show the error if there is one, otherwise the hint.
  const note = error ?? hint
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={id} aria-invalid={!!error} aria-describedby={note ? `${id}-note` : undefined}
        className={`${fieldBase} ${error ? 'border-primary-strong ring-1 ring-primary-strong' : 'border-border'} ${className}`}
        {...rest} />
      {note && <p id={`${id}-note`} role={error ? 'alert' : undefined} className={`mt-1.5 text-sm ${error ? 'font-medium text-text' : 'text-muted'}`}>{error ? `Fix this: ${error}` : note}</p>}
    </div>
  )
}
