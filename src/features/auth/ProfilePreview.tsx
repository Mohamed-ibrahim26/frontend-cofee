import { coffeeSpaces } from '../../data/spaces'
import { Avatar, Badge, Card } from '../../components/ui'
import type { Profile } from './AuthContext'

// Card showing name, role, headline, skills and joined spaces. Used on the last onboarding step and the profile page.
export function ProfilePreview({ p }: { p: Pick<Profile, 'name' | 'role' | 'headline' | 'skills' | 'spaces'> & { experience?: string } }) {
  // Turns saved space slugs into full space objects for display.
  const joined = coffeeSpaces.filter((s) => p.spaces.includes(s.slug))
  return (
    <Card className="p-6">
      <div className="flex items-center gap-4">
        <Avatar name={p.name} size="lg" />
        <div>
          <h3 className="text-xl font-semibold">{p.name || 'Your name'}</h3>
          <p className="text-sm text-muted">{p.role ?? 'Role not chosen'}{p.headline && ` · ${p.headline}`}</p>
          {p.experience && <p className="text-sm text-muted">{p.experience}</p>}
        </div>
      </div>
      <p className="mt-5 text-sm font-medium">Skills and interests</p>
      <ul className="mt-2 flex flex-wrap gap-2">{p.skills.length ? p.skills.map((s) => <li key={s}><Badge>{s}</Badge></li>) : <li className="text-sm text-muted">None selected yet</li>}</ul>
      <p className="mt-5 text-sm font-medium">Coffee Spaces</p>
      <ul className="mt-2 flex flex-wrap gap-2">{joined.length ? joined.map((s) => <li key={s.slug}><Badge tone="success">{s.name}</Badge></li>) : <li className="text-sm text-muted">None selected yet</li>}</ul>
    </Card>
  )
}
