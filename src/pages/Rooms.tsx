import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button, Card, EmptyState, FilterChips, Input, ProgressBar } from '../components/ui'
import { fieldBase } from '../components/ui/Input'
import { members } from '../data/mock/network'
import { challengeStatus, challengeTimes, formatWhen, roomState, rooms, type Idea, type Room, type RoomKind } from '../data/mock/world'
import { useAuth } from '../features/auth/AuthContext'
import { Participants, RoomBadges, RoomCard, RoomJoin, memberCount } from '../features/world/RoomCard'
import { Messages } from '../features/world/Messages'
import { useWorld } from '../features/world/WorldContext'
import { matches } from '../utils/lists'
import NotFound from './NotFound'

const intro = {
  Topic: ['Coffee Rooms', 'Topic rooms for focused conversations. Join a room to take part in its discussion.'],
  Idea: ['Idea Rooms', 'Share a startup or business idea and collect feedback from other members.'],
  Challenge: ['Challenge Rooms', 'Community challenges with clear steps. Join one and track your own progress.'],
} as const
const states = ['Joined', 'Available', 'Full'] as const
const statuses = ['Upcoming', 'Active', 'Completed'] as const

// Directory of rooms of one kind (/app/world/rooms, /ideas or /challenges): search, participation filter, status filter for challenges.
export function WorldRooms({ kind }: { kind: RoomKind }) {
  const { joinedRooms, registeredEvents } = useWorld()
  const [q, setQ] = useState('')
  const [state, setState] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const list = rooms.filter((r) => r.kind === kind && matches(q, r.name, r.description, r.category) && (!state || roomState(r, joinedRooms.has(r.id)) === state) && (!status || challengeStatus(r) === status))
  return <>
    <h1 className="text-2xl font-semibold">{intro[kind][0]}</h1>
    <p className="-mt-2 text-sm text-muted">{intro[kind][1]} You have joined {joinedRooms.size} {joinedRooms.size === 1 ? 'room' : 'rooms'} and registered for {registeredEvents.size} {registeredEvents.size === 1 ? 'event' : 'events'}.</p>
    <Input label="Search" placeholder="Name, topic or description" value={q} onChange={(e) => setQ(e.target.value)} />
    <FilterChips title="Participation" label="participation" options={states} value={state as (typeof states)[number] | null} onChange={setState} />
    {kind === 'Challenge' && <FilterChips title="Status" label="status" options={statuses} value={status as (typeof statuses)[number] | null} onChange={setStatus} />}
    <p role="status" className="text-sm text-muted">{list.length} {list.length === 1 ? 'room' : 'rooms'}</p>
    {list.length
      ? <div className="grid gap-4 sm:grid-cols-2">{list.map((r) => <RoomCard key={r.id} room={r} />)}</div>
      : <EmptyState><p>No rooms match these filters.</p><Button className="mt-3" variant="ghost" onClick={() => { setQ(''); setState(null); setStatus(null) }}>Clear search and filters</Button></EmptyState>}
  </>
}

// Challenge schedule, community progress and your own progress (checking in one step at a time while the challenge is active).
function ChallengePanel({ room, joined }: { room: Room; joined: boolean }) {
  const { steps, completeStep } = useWorld()
  const status = challengeStatus(room)
  const { start, end } = challengeTimes(room)
  const max = room.steps ?? 1
  const done = steps[room.id] ?? 0
  return (
    <Card className="p-5">
      <h2 className="font-heading text-lg font-semibold">Challenge progress</h2>
      <p className="mt-1 text-sm text-muted">{formatWhen(start)} to {formatWhen(end)} · {max} steps</p>
      <p className="mt-4 text-sm">{room.finishers} of {room.count} sample members completed every step</p>
      <div className="mt-1.5"><ProgressBar value={room.finishers ?? 0} max={room.count} label="Community progress" /></div>
      {joined
        ? <div className="mt-5"><p className="text-sm font-medium">Your progress: {done} of {max} steps</p>
            <div className="mt-1.5"><ProgressBar value={done} max={max} label="Your progress" /></div>
            <div className="mt-3">{done >= max ? <p className="text-sm font-medium">You completed every step.</p>
              : status === 'Active' ? <Button onClick={() => completeStep(room.id, max)}>Mark step {done + 1} complete</Button>
              : <p className="text-sm text-muted">{status === 'Upcoming' ? 'Steps open when the challenge starts.' : 'The challenge has ended.'}</p>}</div></div>
        : <p className="mt-5 text-sm text-muted">{status === 'Completed' ? 'This challenge has ended.' : 'Join the challenge to track your own progress.'}</p>}
    </Card>
  )
}

// One shared idea with a feedback thread that opens on demand.
function IdeaItem({ idea, joined }: { idea: Idea; joined: boolean }) {
  const { user } = useAuth()
  const { messages } = useWorld()
  const [open, setOpen] = useState(false)
  const author = members.find((m) => m.id === idea.authorId)
  const count = messages.filter((m) => m.thread === idea.id).length
  return (
    <Card className="p-5">
      <h3 className="text-lg font-semibold leading-snug">{idea.title}</h3>
      <p className="mt-1 text-sm text-muted">{author ? <Link className="text-primary hover:underline" to={`/app/network/people/${author.id}`}>{author.name}</Link> : `${user?.name} (you)`}</p>
      <p className="mt-3 text-[15px]">{idea.body}</p>
      <Button className="mt-3" variant="ghost" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide feedback' : `Feedback (${count})`}</Button>
      {open && <div className="mt-3"><Messages thread={idea.id} canPost={joined} locked="Join this room to give feedback." /></div>}
    </Card>
  )
}

// Ideas of one Idea room: a share form for members, then the list of ideas with their feedback threads.
function IdeaBoard({ room, joined }: { room: Room; joined: boolean }) {
  const { ideas, addIdea } = useWorld()
  const [title, setTitle] = useState(''); const [body, setBody] = useState('')
  const [err, setErr] = useState(''); const [done, setDone] = useState('')
  const list = ideas.filter((i) => i.roomId === room.id)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim().length < 8) return setErr('Give the idea a title of at least 8 characters.')
    if (body.trim().length < 20) return setErr('Describe the idea in at least 20 characters.')
    addIdea(room.id, title.trim(), body.trim()); setTitle(''); setBody(''); setErr(''); setDone('Idea shared. It now appears first in this room.')
  }
  return <>
    <h2 className="font-heading text-lg font-semibold">Ideas</h2>
    {joined
      ? <Card className="p-5"><form onSubmit={submit} noValidate className="space-y-3">
          <h3 className="font-semibold">Share an idea</h3>
          <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <label className="block text-sm font-medium">Details<textarea rows={3} className={`${fieldBase} mt-1.5 h-auto border-border py-2`} value={body} onChange={(e) => setBody(e.target.value)} /></label>
          <p role="alert" className="min-h-5 text-sm font-medium">{err}</p>
          <Button type="submit">Share idea</Button>
          {done && <p role="status" className="text-sm font-medium">{done}</p>}
        </form></Card>
      : <p className="rounded-control border border-dashed border-border p-3 text-sm text-muted">Join this room to share ideas and give feedback.</p>}
    {list.length ? list.map((i) => <IdeaItem key={i.id} idea={i} joined={joined} />) : <EmptyState>No ideas shared yet.</EmptyState>}
  </>
}

// Room page (topic, idea or challenge): details, join state, kind-specific content, discussion and members.
export function RoomPage() {
  const { id } = useParams()
  const { joinedRooms } = useWorld()
  const room = rooms.find((r) => r.id === id)
  if (!room) return <NotFound />
  const joined = joinedRooms.has(room.id)
  const back = { Topic: ['rooms', 'Back to rooms'], Idea: ['ideas', 'Back to idea rooms'], Challenge: ['challenges', 'Back to challenges'] }[room.kind]
  return <>
    <Link to={`/app/world/${back[0]}`} className="text-sm font-medium text-primary hover:underline">{back[1]}</Link>
    <Card className="p-6">
      <RoomBadges room={room} />
      <h1 className="mt-3 text-2xl font-semibold">{room.name}</h1>
      <p className="mt-2 max-w-prose text-muted">{room.description}</p>
      <p className="mt-3 text-sm text-muted">{memberCount(room, joined)}</p>
      <div className="mt-4"><RoomJoin room={room} /></div>
    </Card>
    {room.kind === 'Challenge' && <ChallengePanel room={room} joined={joined} />}
    {room.kind === 'Idea'
      ? <IdeaBoard room={room} joined={joined} />
      : <><h2 className="font-heading text-lg font-semibold">Discussion</h2><Messages thread={room.id} canPost={joined} locked="Join this room to take part in the discussion." /></>}
    <Card className="p-5"><h2 className="font-heading text-lg font-semibold">Members</h2><div className="mt-3"><Participants ids={room.memberIds} you={joined} total={room.count + (joined ? 1 : 0)} /></div></Card>
  </>
}
