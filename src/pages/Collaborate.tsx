import { useState } from 'react'
import { Button, Card, Chip, EmptyState, FilterChips, Input } from '../components/ui'
import { fieldBase } from '../components/ui/Input'
import { opportunityTypes } from '../data/mock/network'
import { skillOptions } from '../data/onboarding'
import { OpportunityCard } from '../features/network/OpportunityCard'
import { useNetwork } from '../features/network/NetworkContext'
import { matches, toggle } from '../utils/lists'

// Form to publish an opportunity. Collapsed to one button until opened, like the post form.
function PublishOpportunity() {
  const { addOpportunity } = useNetwork()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [type, setType] = useState<(typeof opportunityTypes)[number]>('Co-founder')
  const [skills, setSkills] = useState<string[]>([])
  const [description, setDescription] = useState('')
  const [err, setErr] = useState(''); const [done, setDone] = useState('')
  if (!open) return (
    <div>
      {done && <p role="status" className="mb-2 text-sm font-medium">{done}</p>}
      <Button className="w-full sm:w-auto" onClick={() => { setDone(''); setOpen(true) }}>Publish an opportunity</Button>
    </div>
  )
  // Needs a title (8+ chars), at least one skill and a description (20+ chars).
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim().length < 8) return setErr('Give the opportunity a title of at least 8 characters.')
    if (!skills.length) return setErr('Pick at least one skill you are looking for.')
    if (description.trim().length < 20) return setErr('Describe the opportunity in at least 20 characters.')
    addOpportunity({ title: title.trim(), type, skills, description: description.trim() })
    setTitle(''); setSkills([]); setDescription(''); setErr(''); setOpen(false)
    setDone('Published. It now appears first on the board (saved in this browser only).')
  }
  return (
    <Card className="p-5">
      <form onSubmit={submit} noValidate className="space-y-3">
        <h2 className="text-lg font-semibold">Publish an opportunity</h2>
        <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <label className="block text-sm font-medium">Type<select className={`${fieldBase} mt-1.5 border-border`} value={type} onChange={(e) => setType(e.target.value as typeof type)}>{opportunityTypes.map((t) => <option key={t}>{t}</option>)}</select></label>
        <div role="group" aria-label="Skills needed"><p className="mb-2 text-sm font-medium">Skills needed</p>
          <div className="flex flex-wrap gap-2">{skillOptions.map((s) => <Chip key={s} label={s} selected={skills.includes(s)} onToggle={() => setSkills(toggle(skills, s))} />)}</div></div>
        <label className="block text-sm font-medium">Details<textarea rows={3} className={`${fieldBase} mt-1.5 h-auto border-border py-2`} value={description} onChange={(e) => setDescription(e.target.value)} /></label>
        <p role="alert" className="min-h-5 text-sm font-medium">{err}</p>
        <div className="flex gap-2"><Button type="submit">Publish</Button><Button variant="ghost" onClick={() => { setOpen(false); setErr('') }}>Cancel</Button></div>
      </form>
    </Card>
  )
}

// Cofounder and collaboration board (/app/network/collaborate): publish, search and filter by type and skill.
export default function Collaborate() {
  const { opportunities } = useNetwork()
  const [q, setQ] = useState('')
  const [type, setType] = useState<string | null>(null)
  const [skill, setSkill] = useState<string | null>(null)
  const skillsInUse = skillOptions.filter((s) => opportunities.some((o) => o.skills.includes(s)))
  const list = opportunities.filter((o) => matches(q, o.title, o.description, o.type, o.skills.join(' ')) && (!type || o.type === type) && (!skill || o.skills.includes(skill)))
  return <>
    <h1 className="text-2xl font-semibold">Co-founder and collaboration board</h1>
    <PublishOpportunity />
    <Input label="Search opportunities" placeholder="Title, skill or type" value={q} onChange={(e) => setQ(e.target.value)} />
    <FilterChips title="Type" label="type" options={opportunityTypes} value={type} onChange={setType} />
    <FilterChips title="Skill needed" label="skill" options={skillsInUse} value={skill} onChange={setSkill} />
    <p role="status" className="text-sm text-muted">{list.length} {list.length === 1 ? 'opportunity' : 'opportunities'}</p>
    {list.length ? <div className="space-y-4">{list.map((o) => <OpportunityCard key={o.id} o={o} />)}</div>
      : <EmptyState><p>No opportunities match these filters.</p><Button className="mt-3" variant="ghost" onClick={() => { setQ(''); setType(null); setSkill(null) }}>Clear search and filters</Button></EmptyState>}
  </>
}
