import { Link, Navigate } from 'react-router-dom'
import { Button, Card } from '../components/ui'
import { useNetwork } from '../features/network/NetworkContext'
import { useAuth } from '../features/auth/AuthContext'
import { ProfilePreview } from '../features/auth/ProfilePreview'

/** Profile page inside the app shell. */
// Profile page (/app/profile): shows the saved profile and a log out button.
export default function Account() {
  const { user, logOut } = useAuth()
  const { connections, opportunities } = useNetwork()
  const mine = opportunities.filter((o) => o.authorId === 'me').length
  if (!user) return <Navigate to="/login" replace />
  return (
    <section>
      <h1 className="text-3xl font-semibold">You're in, {user.name.split(' ')[0]}</h1>
      <p className="mt-2 text-muted">Your profile is saved in this browser only.</p>
      <div className="mt-6"><ProfilePreview p={user} /></div>
      <Card className="mt-6 p-4 text-sm"><Link className="font-medium text-primary hover:underline" to="/app/network/connections">{connections.size} {connections.size === 1 ? 'connection' : 'connections'}</Link> · <Link className="font-medium text-primary hover:underline" to="/app/network/collaborate">{mine} {mine === 1 ? 'opportunity' : 'opportunities'} published</Link></Card>
      <Card className="mt-6 flex items-center justify-between p-4"><span className="text-sm text-muted">Signed in as {user.email}</span><Button variant="ghost" onClick={logOut}>Log out</Button></Card>
    </section>
  )
}
