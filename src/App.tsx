import { Navigate, Route, Routes } from 'react-router-dom'
import MarketingLayout from './layouts/MarketingLayout'
import Landing from './pages/Landing'
import AuthPage from './pages/AuthPage'
import Onboarding from './pages/Onboarding'
import Account from './pages/Account'
import AppShell from './layouts/AppShell'
import SectionLayout from './layouts/SectionLayout'
import { WorldRooms, RoomPage } from './pages/Rooms'
import { EventDirectory, EventPage } from './pages/Events'
import { PeopleDirectory, MemberProfile } from './pages/People'
import { StartupDirectory, StartupProfile } from './pages/Startups'
import Collaborate from './pages/Collaborate'
import Connections from './pages/Connections'
import { MainFeed, SpacesDiscovery, SpaceFeed, SavedPosts } from './pages/Feeds'
import PostDetail from './pages/PostDetail'
import Discover from './pages/Discover'
import Notifications from './pages/Notifications'
import Progress from './pages/Progress'
import NotFound from './pages/NotFound'

// Declares every page (route) of the website.
// - Public pages use MarketingLayout (top header + footer): /, /signup, /login, /onboarding, and the 404 page.
// - Logged-in pages live under /app and use AppShell (sidebar + search + side panel).
// To add a page: create a file in src/pages, import it above, then add a <Route> here.
// Tabs of the two sections that use SectionLayout (paths are relative to /app/network and /app/world).
const networkTabs = [{ to: 'people', label: 'People' }, { to: 'startups', label: 'Startups' }, { to: 'collaborate', label: 'Collaborate' }, { to: 'connections', label: 'Connections' }]
const worldTabs = [{ to: 'rooms', label: 'Rooms' }, { to: 'ideas', label: 'Ideas' }, { to: 'challenges', label: 'Challenges' }, { to: 'events', label: 'Events' }]

export default function App() {
  return (
    <Routes>
      <Route element={<MarketingLayout />}>
        <Route index element={<Landing />} />
        <Route path="signup" element={<AuthPage mode="signup" />} />
        <Route path="login" element={<AuthPage mode="login" />} />
        <Route path="onboarding" element={<Onboarding />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="app" element={<AppShell />}>
        <Route index element={<MainFeed />} />
        <Route path="spaces" element={<SpacesDiscovery />} />
        <Route path="spaces/:slug" element={<SpaceFeed />} />
        <Route path="posts/:id" element={<PostDetail />} />
        <Route path="search" element={<Discover />} />
        <Route path="saved" element={<SavedPosts />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="progress" element={<Progress />} />
        <Route path="network" element={<SectionLayout label="Network" tabs={networkTabs} note="Sample data: members, startups and opportunities are fictional. Connections and opportunities you add are saved in this browser only." />}>
          <Route index element={<Navigate to="people" replace />} />
          <Route path="people" element={<PeopleDirectory />} />
          <Route path="people/:id" element={<MemberProfile />} />
          <Route path="startups" element={<StartupDirectory />} />
          <Route path="startups/:id" element={<StartupProfile />} />
          <Route path="collaborate" element={<Collaborate />} />
          <Route path="connections" element={<Connections />} />
        </Route>
        <Route path="world" element={<SectionLayout label="Coffee World" tabs={worldTabs} note="Prototype: rooms, challenges, events and people are fictional samples. Nothing is real-time: your joins, ideas and messages are saved in this browser only." />}>
          <Route index element={<Navigate to="rooms" replace />} />
          <Route path="rooms" element={<WorldRooms kind="Topic" />} />
          <Route path="rooms/:id" element={<RoomPage />} />
          <Route path="ideas" element={<WorldRooms kind="Idea" />} />
          <Route path="ideas/:id" element={<RoomPage />} />
          <Route path="challenges" element={<WorldRooms kind="Challenge" />} />
          <Route path="challenges/:id" element={<RoomPage />} />
          <Route path="events" element={<EventDirectory />} />
          <Route path="events/:id" element={<EventPage />} />
        </Route>
        <Route path="profile" element={<Account />} />
      </Route>
    </Routes>
  )
}
