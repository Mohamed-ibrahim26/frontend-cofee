# PAGE_COMPONENT_MAP

Routes are declared in `src/App.tsx` (~line 32). All styling is Tailwind classes plus tokens in `src/styles/index.css`; there are no per-page CSS files. In the hosted single-file preview the router keeps the address in memory, so the browser URL does not change.

## Public pages (frame: `src/layouts/MarketingLayout.tsx` = Header + Footer)
| Page / route | Main file | Components | Important functions |
|---|---|---|---|
| Landing `/` | `src/pages/Landing.tsx` | HeroDemo, SpaceExplorer, ButtonLink, Card | `home` destination logic |
| Sign up `/signup`, Log in `/login` | `src/pages/AuthPage.tsx` | Input, Button, Card | `submit`, `set`, `emailOk`; uses `useAuth` |
| Onboarding `/onboarding` | `src/pages/Onboarding.tsx` | Chip, Input, ProfilePreview | `next`, `problem`, `toggle` |
| Not found `*` | `src/pages/NotFound.tsx` | ButtonLink | none |

## Logged-in pages (frame: `src/layouts/AppShell.tsx` = top bar + sidebar + right panel; wraps `FeedProvider`)
| Page / route | Main file | Components | Important functions |
|---|---|---|---|
| Home feed `/app` | `src/pages/Feeds.tsx` → `MainFeed` | CreatePost, PostCard, Chip | type filter |
| Coffee Spaces `/app/spaces` | `Feeds.tsx` → `SpacesDiscovery` | Card, Button | Join/Leave via `save` |
| One space `/app/spaces/:slug` | `Feeds.tsx` → `SpaceFeed` | CreatePost, PostCard, Chip, Badge | type + tag filters, top contributors |
| Post `/app/posts/:id` | `src/pages/PostDetail.tsx` | PostCard, Badge, Reply | `addComment`, `acceptComment` |
| Explore / search `/app/search` | `src/pages/Discover.tsx` | PostCard, Badge | `?q=` filter |
| Notifications `/app/notifications` | `src/pages/Notifications.tsx` | Card, Button | mark all read |
| Progress `/app/progress` | `src/pages/Progress.tsx` | XPBar, Card, Badge | quests/badges rules |
| Profile `/app/profile` | `src/pages/Account.tsx` | ProfilePreview | `logOut` |

## Network pages (frame: AppShell + `src/layouts/SectionLayout.tsx` tabs; state in `NetworkContext`)
| Page / route | Main file | Components | Important functions |
|---|---|---|---|
| People `/app/network/people` | `src/pages/People.tsx` → `PeopleDirectory` | MemberCard, FilterChips, Input, EmptyState | role/skill/interest filters, `matches` search |
| Member profile `/app/network/people/:id` | `People.tsx` → `MemberProfile` | ProfilePreview, ConnectButton, OpportunityCard | activity counted from sample posts |
| Startups `/app/network/startups` | `src/pages/Startups.tsx` → `StartupDirectory` | FilterChips, Card, Badge | industry/stage filters, search |
| Startup profile `/app/network/startups/:id` | `Startups.tsx` → `StartupProfile` | MemberCard (founder), OpportunityCard | opportunities by `startupId` |
| Collaborate `/app/network/collaborate` | `src/pages/Collaborate.tsx` | OpportunityCard, FilterChips, Chip | `PublishOpportunity` form, search/filters |
| Connections `/app/network/connections` | `src/pages/Connections.tsx` | MemberCard, EmptyState | connect/disconnect |

## Coffee World pages (frame: AppShell + `src/layouts/SectionLayout.tsx`; state in `WorldContext`)
| Page / route | Main file | Components | Important functions |
|---|---|---|---|
| Rooms `/app/world/rooms` (topic rooms) | `src/pages/Rooms.tsx` → `WorldRooms` | RoomCard, FilterChips, Input | search, participation filter |
| Idea rooms `/app/world/ideas` | `Rooms.tsx` → `WorldRooms` | RoomCard | same |
| Challenges `/app/world/challenges` | `Rooms.tsx` → `WorldRooms` | RoomCard, FilterChips | status filter |
| Room page `/app/world/rooms/:id`, `/ideas/:id`, `/challenges/:id` | `Rooms.tsx` → `RoomPage` | ChallengePanel, IdeaBoard, Messages, Participants, JoinButton | join/leave, `completeStep`, `addIdea` |
| Events `/app/world/events` | `src/pages/Events.tsx` → `EventDirectory` | Card, Badge, FilterChips, JoinButton | state filter, sorting |
| Event page `/app/world/events/:id` | `Events.tsx` → `EventPage` | Messages, Participants, EventAction | register/cancel, simulated live discussion |

## Shared pieces
`src/components/ErrorBoundary.tsx` (wraps the whole app), `SkipLink`, `XpChip` (in AppShell). UI kit `src/components/ui/` (Button, ButtonLink, Card, Badge, Chip, Input, XPBar). Layout `src/components/layout/` (Header, Footer, Logo). State: `AuthContext` (login/profile, localStorage) and `FeedContext` (posts, replies, XP). Data: `src/data/spaces.ts`, `onboarding.ts`, `mock/posts.ts`. Assets: `public/brand/` (logo slot, empty).
