import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Button, Chip, Input } from '../components/ui'
import { roles, skillOptions, type Role } from '../data/onboarding'
import { coffeeSpaces } from '../data/spaces'
import { toggle } from '../utils/lists'
import { useAuth } from '../features/auth/AuthContext'
import { ProfilePreview } from '../features/auth/ProfilePreview'

// Names of the five onboarding steps.
const steps = ['Role', 'Profile', 'Skills', 'Spaces', 'Preview']
// Adds the value to a list if missing, removes it if present.
// Shared look of the big selectable cards (roles and spaces).
const choice = (on: boolean) => `rounded-card border p-4 text-left transition-colors ${on ? 'border-primary bg-primary text-surface' : 'border-border bg-surface hover:border-primary'}`

// Five-step profile setup (/onboarding). Saves everything when finished.
export default function Onboarding() {
  const { user, save } = useAuth()
  const nav = useNavigate()
  const [i, setI] = useState(0)
  // `d` = answers so far (draft), starting from any saved profile.
  const [d, setD] = useState(() => ({ name: user?.name ?? '', role: user?.role as Role | undefined, headline: user?.headline ?? '', skills: user?.skills ?? [], spaces: user?.spaces ?? [] }))
  const [err, setErr] = useState('')
  if (!user) return <Navigate to="/signup" replace />
  if (user.onboarded) return <Navigate to="/app" replace />

  // Validation message for the current step (empty string = OK).
  const problem = [!d.role && 'Choose the role that fits you best.', d.name.trim().length < 2 && 'Enter your name.', !d.skills.length && 'Pick at least one skill or interest.', !d.spaces.length && 'Join at least one Coffee Space.', ''][i]
  // Continue button: validates, moves to the next step, or saves and goes to /app on the last step.
  const next = () => {
    if (problem) return setErr(problem)
    setErr('')
    if (i < steps.length - 1) return setI(i + 1)
    save({ ...d, name: d.name.trim(), onboarded: true }); nav('/app')
  }

  return (
    <section className="mx-auto max-w-2xl px-5 py-12">
      <div role="progressbar" aria-label="Onboarding progress" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={i + 1} aria-valuetext={`Step ${i + 1} of ${steps.length}: ${steps[i]}`}>
        <div className="flex gap-1.5">{steps.map((s, n) => <span key={s} className={`h-1.5 flex-1 rounded-full transition-colors ${n <= i ? 'bg-secondary' : 'bg-border'}`} />)}</div>
        <p className="mt-2 text-sm text-muted">Step {i + 1} of {steps.length}: {steps[i]}</p>
      </div>
      <div className="mt-6">
        {i === 0 && <><h1 className="text-3xl font-semibold">What brings you here?</h1>
          <div role="radiogroup" aria-label="Role" className="mt-5 grid gap-3 sm:grid-cols-2">
            {roles.map((r) => (
              <button key={r.name} type="button" role="radio" aria-checked={d.role === r.name} onClick={() => setD({ ...d, role: r.name })}
                className={choice(d.role === r.name)}>
                <span className="block font-heading font-semibold">{r.name}</span><span className={`text-sm ${d.role === r.name ? '' : 'text-muted'}`}>{r.blurb}</span>
              </button>))}
          </div></>}
        {i === 1 && <><h1 className="text-3xl font-semibold">Tell people who you are</h1>
          <div className="mt-5 space-y-4"><Input label="Full name" value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} />
            <Input label="Headline (optional)" placeholder="Founder at a seed-stage logistics startup" maxLength={80} value={d.headline} onChange={(e) => setD({ ...d, headline: e.target.value })} hint="One line shown under your name." /></div></>}
        {i === 2 && <><h1 className="text-3xl font-semibold">What are you good at or curious about?</h1><p className="mt-2 text-muted">Pick as many as you like.</p>
          <div className="mt-5 flex flex-wrap gap-2">{skillOptions.map((s) => <Chip key={s} label={s} selected={d.skills.includes(s)} onToggle={() => setD({ ...d, skills: toggle(d.skills, s) })} />)}</div></>}
        {i === 3 && <><h1 className="text-3xl font-semibold">Choose your Coffee Spaces</h1><p className="mt-2 text-muted">You can join or leave spaces later.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">{coffeeSpaces.map((s) => {
            const on = d.spaces.includes(s.slug)
            return <button key={s.slug} type="button" aria-pressed={on} onClick={() => setD({ ...d, spaces: toggle(d.spaces, s.slug) })}
              className={choice(on)}>
              <span className="block font-heading font-semibold">{s.name}</span><span className={`text-sm ${on ? '' : 'text-muted'}`}>{s.tagline}</span></button>
          })}</div></>}
        {i === 4 && <><h1 className="text-3xl font-semibold">Looks good?</h1><div className="mt-5"><ProfilePreview p={d} /></div></>}
      </div>
      <p role="alert" className="mt-4 min-h-5 text-sm font-medium">{err}</p>
      <div className="mt-2 flex justify-between">
        <Button variant="ghost" disabled={i === 0} onClick={() => { setErr(''); setI(i - 1) }}>Back</Button>
        <Button onClick={next}>{i === steps.length - 1 ? 'Finish setup' : 'Continue'}</Button>
      </div>
    </section>
  )
}
