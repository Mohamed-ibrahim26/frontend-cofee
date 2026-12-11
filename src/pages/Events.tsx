import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, Card, EmptyState, FilterChips, Input } from '../components/ui'
import { members } from '../data/mock/network'
import { eventState, eventTimes, events, formatWhen, type WorldEvent } from '../data/mock/world'
import { JoinButton } from '../features/world/JoinButton'
import { Messages } from '../features/world/Messages'
import { Participants } from '../features/world/RoomCard'
import { useWorld } from '../features/world/WorldContext'
import { matches } from '../utils/lists'
import NotFound from './NotFound'

const filters = ['Live', 'Upcoming', 'Completed', 'Registered'] as const
const stateTone = { Live: 'success', Upcoming: 'xp', Completed: 'neutral' } as const
const order = { Live: 0, Upcoming: 1, Completed: 2 }

// Register / cancel for an event. Completed events are closed; full events cannot be joined; a live event is joined as a session.
function EventAction({ e }: { e: WorldEvent }) {
  const { registeredEvents, toggleEvent } = useWorld()
  const state = eventState(e)
  const on = registeredEvents.has(e.id)
  if (state === 'Completed') return on ? <Badge tone="success">You were registered</Badge> : <Button disabled>Registration closed</Button>
  const live = state === 'Live'
  return <JoinButton on={on} blocked={e.count >= e.capacity ? 'Event full' : undefined} join={live ? 'Join live session' : 'Register'} leave={live ? 'Leave session' : 'Cancel registration'} name={e.title} onToggle={() => toggleEvent(e.id)} />
}

// Badges for the event state (Live, Upcoming, Completed) and your registration.
function EventBadges({ e }: { e: WorldEvent }) {
  const { registeredEvents } = useWorld()
  const state = eventState(e)
  const on = registeredEvents.has(e.id)
  return (
    <div className="flex flex-wrap gap-2">
      <Badge tone={stateTone[state]}>{state}</Badge>
      {on && <Badge tone="success">Registered</Badge>}
      {!on && state !== 'Completed' && e.count >= e.capacity && <Badge>Full</Badge>}
    </div>
  )
}

// Events directory (/app/world/events): search plus filter by Live, Upcoming, Completed or the events you registered for.
export function EventDirectory() {
  const { registeredEvents } = useWorld()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<string | null>(null)
  const list = events
    .filter((e) => matches(q, e.title, e.description) && (!filter || (filter === 'Registered' ? registeredEvents.has(e.id) : eventState(e) === filter)))
    .sort((a, b) => order[eventState(a)] - order[eventState(b)] || (eventState(a) === 'Completed' ? eventTimes(b).start - eventTimes(a).start : eventTimes(a).start - eventTimes(b).start))
  return <>
    <h1 className="text-2xl font-semibold">Events</h1>
    <Input label="Search events" placeholder="Title or topic" value={q} onChange={(e) => setQ(e.target.value)} />
    <FilterChips title="Show" label="event status" options={filters} value={filter as (typeof filters)[number] | null} onChange={setFilter} />
    <p role="status" className="text-sm text-muted">{list.length} {list.length === 1 ? 'event' : 'events'}</p>
    {list.length
      ? <div className="grid gap-4 sm:grid-cols-2">{list.map((e) => {
          const organizer = members.find((m) => m.id === e.organizerId)
          return (
            <Card key={e.id} className="flex flex-col p-5">
              <EventBadges e={e} />
              <h3 className="mt-3 font-heading text-lg font-semibold leading-tight"><Link to={`/app/world/events/${e.id}`} className="hover:underline">{e.title}</Link></h3>
              <p className="mt-1 text-sm text-muted">{formatWhen(eventTimes(e).start)}</p>
              <p className="mt-1 flex-1 text-sm text-muted">Organizer: {organizer?.name}</p>
              <p className="mt-3 text-xs text-muted">{e.count + (registeredEvents.has(e.id) && eventState(e) !== 'Completed' ? 1 : 0)} / {e.capacity} attending (sample)</p>
              <div className="mt-3"><EventAction e={e} /></div>
            </Card>)
        })}</div>
      : <EmptyState><p>No events match.</p><Button className="mt-3" variant="ghost" onClick={() => { setQ(''); setFilter(null) }}>Clear search and filters</Button></EmptyState>}
  </>
}

// Event page (/app/world/events/:id): details and registration, plus the live discussion while the event is live.
// The live discussion is a SIMULATED prototype: no audio, video or real-time connection exists, and nobody else is online.
export function EventPage() {
  const { id } = useParams()
  const { registeredEvents } = useWorld()
  const e = events.find((x) => x.id === id)
  if (!e) return <NotFound />
  const state = eventState(e)
  const on = registeredEvents.has(e.id)
  const { start, end } = eventTimes(e)
  const organizer = members.find((m) => m.id === e.organizerId)
  const attending = e.count + (on && state !== 'Completed' ? 1 : 0)
  const people = [e.organizerId, ...e.memberIds]
  return <>
    <Link to="/app/world/events" className="text-sm font-medium text-primary hover:underline">Back to events</Link>
    <Card className="p-6">
      <EventBadges e={e} />
      <h1 className="mt-3 text-2xl font-semibold">{e.title}</h1>
      <p className="mt-1 text-sm text-muted">{formatWhen(start)} to {formatWhen(end)} · Organizer: {organizer && <Link className="text-primary hover:underline" to={`/app/network/people/${organizer.id}`}>{organizer.name}</Link>}</p>
      <p className="mt-3 max-w-prose text-muted">{e.description}</p>
      <p className="mt-3 text-sm text-muted">{attending} / {e.capacity} attending (sample)</p>
      <div className="mt-4"><EventAction e={e} /></div>
    </Card>
    {state === 'Live' && (
      <Card className="p-5">
        <div className="flex flex-wrap items-center gap-2"><Badge tone="success">Live now</Badge><span className="text-sm font-medium">Live discussion (simulated prototype)</span></div>
        <p className="mt-1 text-sm text-muted">No audio, video or real-time connection exists yet. Sample messages are fixed and yours are saved in this browser only.</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_16rem]">
          <Messages thread={e.id} canPost={on} locked="Join the live session to write in the discussion." />
          <div><h2 className="mb-3 font-heading text-lg font-semibold">In the session</h2><Participants ids={people} you={on} total={attending} live /></div>
        </div>
      </Card>)}
    {state === 'Upcoming' && <Card className="p-5"><h2 className="font-heading text-lg font-semibold">Who is attending</h2><p className="mt-1 text-sm text-muted">The live discussion opens when the event starts.</p><div className="mt-3"><Participants ids={people} you={on} total={attending} /></div></Card>}
    {state === 'Completed' && <><h2 className="font-heading text-lg font-semibold">Discussion archive</h2><Messages thread={e.id} canPost={false} locked="This event has ended, so the discussion is closed." /></>}
  </>
}
