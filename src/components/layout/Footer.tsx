import { Logo } from './Logo'

// Bottom bar of public pages with the logo and the prototype notice.
export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <Logo size={24} />
        <p className="max-w-md">Front-end prototype. All posts, people and numbers shown are fictional samples; nothing is connected to a backend yet.</p>
      </div>
    </footer>
  )
}
