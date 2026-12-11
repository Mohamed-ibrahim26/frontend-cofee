import { Link } from 'react-router-dom'
import { Avatar, Badge, Card } from '../../components/ui'
import { members } from '../../data/mock/network'
import { challengeStatus, roomState, type Room } from '../../data/mock/world'
import { JoinButton } from './JoinButton'
import { useWorld } from './WorldContext'

// Address of a room page: topic rooms, idea rooms and challenges each live under their own tab.
export const roomPath = (r: Room) => `/app/world/${r.kind === 'Topic' ? 'rooms' : r.kind === 'Idea' ? 'ideas' : 'challenges'}/${r.id}`
const stateTone = { Joined: 'success', Available: 'xp', Full: 'neutral' } as const
const statusTone = { Active: 'success', Upcoming: 'xp', Completed: 'neutral' } as const

// Category, challenge status (challenges only) and the participation state: Joined, Available or Full.
export function RoomBadges({ room }: { room: Room }) {
  const { joinedRooms } = useWorld()
  const state = roomState(room, joinedRooms.has(room.id))
  const status = room.kind === 'Challenge' ? challengeStatus(room) : null
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>{room.category}</Badge>
      {status && <Badge tone={statusTone[status]}>{status}</Badge>}
      <Badge tone={stateTone[state]}>{state}</Badge>
    </div>
  )
}

// Number of members in a room. The logged-in person is added on top of the sample members when joined.
export const memberCount = (room: Room, joined: boolean) => `${room.count + (joined ? 1 : 0)} / ${room.capacity} members (sample)`

// Join / leave button with the reason when joining is not possible (full room, ended challenge).
export function RoomJoin({ room }: { room: Room }) {
  const { joinedRooms, toggleRoom } = useWorld()
  const challenge = room.kind === 'Challenge'
  const blocked = challenge && challengeStatus(room) === 'Completed' ? 'Challenge ended' : room.count >= room.capacity ? 'Room full' : undefined
  return <JoinButton on={joinedRooms.has(room.id)} blocked={blocked} join={challenge ? 'Join challenge' : 'Join room'} leave={challenge ? 'Leave challenge' : 'Leave room'} name={room.name} onToggle={() => toggleRoom(room.id)} />
}

export function RoomCard({ room }: { room: Room }) {
  const { joinedRooms } = useWorld()
  return (
    <Card className="flex flex-col p-5">
      <RoomBadges room={room} />
      <h3 className="mt-3 font-heading text-lg font-semibold leading-tight"><Link to={roomPath(room)} className="hover:underline">{room.name}</Link></h3>
      <p className="mt-1 flex-1 text-sm text-muted">{room.description}</p>
      <p className="mt-3 text-xs text-muted">{memberCount(room, joinedRooms.has(room.id))}</p>
      <div className="mt-3"><RoomJoin room={room} /></div>
    </Card>
  )
}

// Sample members in a room or event, plus you when joined. `live` adds an "In session" dot for live events.
export function Participants({ ids, you, total, live }: { ids: string[]; you: boolean; total: number; live?: boolean }) {
  const list = ids.map((id) => members.find((m) => m.id === id)).filter((m) => m !== undefined)
  return (
    <div>
      <p className="text-sm text-muted">{total} participants (sample)</p>
      <ul className="mt-3 space-y-2">
        {list.map((m) => (
          <li key={m.id} className="flex items-center gap-3 text-sm">
            <Avatar name={m.name} />
            <span className="min-w-0 flex-1"><Link className="font-medium hover:underline" to={`/app/network/people/${m.id}`}>{m.name}</Link><br /><span className="text-muted">{m.role}</span></span>
            {live && <span className="flex items-center gap-1.5 text-xs text-muted"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-success" />In session</span>}
          </li>
        ))}
        {you && <li className="text-sm font-medium">You are taking part</li>}
      </ul>
    </div>
  )
}
