import { ButtonLink } from '../components/ui'

// Shown for unknown addresses.
export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-3xl font-semibold">This page isn't on the menu</h1>
      <p className="mt-3 text-muted">The address may be mistyped, or the page hasn't been built yet.</p>
      <ButtonLink to="/" className="mt-6">Back to home</ButtonLink>
    </section>
  )
}
