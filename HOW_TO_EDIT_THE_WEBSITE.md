# HOW_TO_EDIT_THE_WEBSITE

Line numbers are for this delivered version. After you edit, they shift, so always search for the name shown (Ctrl+F). Table columns: what you want / file / exact place / what to change.

## A. Colours
Colours are defined once in `src/styles/index.css`. Change the HEX there and every page follows.
| What | File | Where | Change |
|---|---|---|---|
| Espresso #30251F (text, dark) | `src/styles/index.css` | `--cc-espresso:` (~line 8) | Replace the HEX value |
| Coffee Brown #76543C (primary buttons) | `src/styles/index.css` | `--cc-coffee:` (~line 9) | Replace the HEX value |
| Caramel #C99B6B (accent, XP) | `src/styles/index.css` | `--cc-caramel:` (~line 10) | Replace the HEX value |
| Warm Cream #F4EBDD (page background) | `src/styles/index.css` | `--cc-cream:` (~line 11) | Replace the HEX value |
| Soft White #FFFCF7 (cards, inputs) | `src/styles/index.css` | `--cc-white:` (~line 12) | Replace the HEX value |
| Sage Green #82947A (success) | `src/styles/index.css` | `--cc-sage:` (~line 13) | Replace the HEX value |
| Page background | `src/styles/index.css` | `--color-background:` (~line 33) | Point it at a different `--cc-*` colour |
| Card/input background | `src/styles/index.css` | `--color-surface:` (~line 35) | same |
| Primary button colour | `src/styles/index.css` | `--color-primary:` (~line 27) | same |
| Primary button hover | `src/styles/index.css` | `--color-primary-strong:` (~line 29) | same |
| Accent / secondary button | `src/styles/index.css` | `--color-secondary:` (~line 31) | same |
| Text colour | `src/styles/index.css` | `--color-text:` (~line 37) | same |
| Hint/description text | `src/styles/index.css` | `--color-muted:` (~line 39) | Change the 68% mix or the colours |
| Borders | `src/styles/index.css` | `--color-border:` (~line 41) | Change the 14% mix |
| Success colour | `src/styles/index.css` | `--color-success:` (~line 43) | same |

Example: make primary buttons darker: in `--color-primary: var(--cc-coffee);` change `--cc-coffee` to `--cc-espresso`.

## B. Pages
Text edits are plain text inside the JSX. Colours/sizes are Tailwind classes in `className="..."` (see DESIGN_SYSTEM_REFERENCE.md for the meaning of each class).

### Public home page (route `/`) — `src/pages/Landing.tsx`
| What | File | Where | Change |
|---|---|---|---|
| Main heading | `src/pages/Landing.tsx` | `Brew ideas.` (~line 15) | Edit the words; `text-4xl sm:text-5xl lg:text-6xl` sets the size per screen |
| Intro paragraph | `src/pages/Landing.tsx` | `A community where founders` (~line 17) | Edit text; `text-lg text-muted` = size/colour |
| Primary button text/destination | `src/pages/Landing.tsx` | `<ButtonLink to={home}` (~line 20) | Text is inside `{...}`; `to` is the destination; `size="lg"` |
| Second button | `src/pages/Landing.tsx` | `<ButtonLink to="#spaces"` (~line 21) | `variant="ghost"` = outlined; use "secondary" for caramel |
| Spaces section heading | `src/pages/Landing.tsx` | `Six spaces, six conversations` (~line 29) | Edit text |
| XP / Reputation section | `src/pages/Landing.tsx` | `Reward the help, not the noise` (~line 36) | Edit headings and the two <Card> texts below it |
| Section spacing | `src/pages/Landing.tsx` | `py-14 md:py-20` (~line 28) | `py-14` = vertical padding on mobile, `md:py-20` on larger screens |
| Demo card content | `src/features/landing/HeroDemo.tsx` | `How did you price` (~line 18) | Question/answer text of the demo post |
| Space tabs | `src/data/spaces.ts` | `export const coffeeSpaces` (~line 12) | Edit names, taglines, descriptions, categories (shown on landing, onboarding, spaces pages) |

### Header, footer, logo, browser tab
| What | File | Where | Change |
|---|---|---|---|
| Top menu links | `src/components/layout/Header.tsx` | `const links =` (~line 8) | Add/rename `{ to, label }` items |
| Main top-right button text | `src/components/layout/Header.tsx` | `const cta =` (~line 18) | Change `label` values |
| Footer text | `src/components/layout/Footer.tsx` | `Front-end prototype` (~line 9) | Edit sentence |
| Logo image | `src/components/layout/Logo.tsx` | `/brand/logo-mark.svg` (~line 4) | Put the official file at `public/brand/logo-mark.svg`; no code change needed |
| Logo wordmark text/size | `src/components/layout/Logo.tsx` | `Coffee Corner</span>` (~line 13) | `text-xl font-semibold` = size/weight |
| Logo size (pixels) | `src/components/layout/Logo.tsx` | `export function Logo` (~line 7) | `size` prop; callers pass 48, 32 (default), 24 |
| Browser tab title | `index.html` | `<title>` (~line 8) | Edit text |
| Search-engine description | `index.html` | `name="description"` (~line 7) | Edit `content` |

### Sign up / Log in (`/signup`, `/login`) — `src/pages/AuthPage.tsx`
| What | File | Where | Change |
|---|---|---|---|
| Headings | `src/pages/AuthPage.tsx` | `Join Coffee Corner` (~line 41) | Both headings and intro texts are in the same <section> |
| Button labels | `src/pages/AuthPage.tsx` | `Create account` (~line 49) | "Create account" / "Log in" |
| Prototype notice | `src/pages/AuthPage.tsx` | `Prototype notice` (~line 54) | Edit or remove the box |

### Onboarding (`/onboarding`) — `src/pages/Onboarding.tsx`
| What | File | Where | Change |
|---|---|---|---|
| Step names | `src/pages/Onboarding.tsx` | `const steps` (~line 11) | Edit names (keep 5 entries unless you also change the step blocks) |
| Roles | `src/data/onboarding.ts` | `export const roles` (~line 4) | Edit name/blurb |
| Skills list | `src/data/onboarding.ts` | `export const skillOptions` (~line 12) | Add or remove words |
| Step headings | `src/pages/Onboarding.tsx` | `What brings you here?` (~line 44) | Each step has an <h1> |
| Required-field messages | `src/pages/Onboarding.tsx` | `const problem` (~line 28) | Edit the sentences in the array |

### Logged-in app (`/app/...`)
| What | File | Where | Change |
|---|---|---|---|
| Sidebar links | `src/layouts/AppShell.tsx` | `const nav =` (~line 12) | Add `{ to, label, end }` items (route must exist in App.tsx) |
| Sidebar active colour | `src/layouts/AppShell.tsx` | `const item =` (~line 46) | `bg-primary text-surface` = active state |
| Top bar / search box | `src/layouts/AppShell.tsx` | `role="search"` (~line 55) | Placeholder text and width (`max-w-sm`) |
| Right panel | `src/layouts/AppShell.tsx` | `function RightPanel` (~line 21) | Cards "Trending topics" and "Your spaces" |
| Home feed title | `src/pages/Feeds.tsx` | `Your Coffee Corner` (~line 22) | Edit text |
| Space page header | `src/pages/Feeds.tsx` | `export function SpaceFeed` (~line 47) | Layout of title/description/Join button |
| Post card layout | `src/features/feed/PostCard.tsx` | `export function PostCard` (~line 8) | Order of space, type, title, text, tags, buttons |
| Progress page sections | `src/pages/Progress.tsx` | `export default function Progress` (~line 8) | One <Card> per section |
| Quests | `src/pages/Progress.tsx` | `const quests` (~line 15) | Edit name/hint; `done` is the rule |
| Badges | `src/pages/Progress.tsx` | `const badges` (~line 21) | Edit name/how/rule `on` |
| XP per post / per reply | `src/features/feed/FeedContext.tsx` | `award(c, `post:` (~line 42) | Last number (5) = XP for a post |
| XP per reply and reply cap | `src/features/feed/FeedContext.tsx` | `const earns = body.length >= 30` (~line 47) | `30` = min characters, `3` = XP; cap in `COMMENT_XP_CAP` line 23 |
| Level size | `src/pages/Progress.tsx` | `const level =` (~line 11) | `100` XP per level (also `% 100` in the XPBar line) |

### Network: people, startups, collaboration (`/app/network/...`)
| What | File | Where | Change |
|---|---|---|---|
| Sample members (name, role, headline, skills, interests, experience) | `src/data/mock/network.ts` | `export const members` (~line 7) | Edit or add objects; keep `id` unique; `interests` are Coffee Space slugs |
| Sample startups | `src/data/mock/network.ts` | `export const startups` (~line 25) | Edit or add; `founderId` must match a member id |
| Industry and stage filter lists | `src/data/mock/network.ts` | `export const industries` (~line 22) | Add words, then use them in `startups` |
| Opportunity types | `src/data/mock/network.ts` | `export const opportunityTypes` (~line 34) | Add/rename types |
| Sample opportunities | `src/data/mock/network.ts` | `export const seedOpportunities` (~line 37) | Edit text, skills, `startupId` |
| Role and skill lists used in filters/forms | `src/data/onboarding.ts` | `export const skillOptions` (~line 12) | Same lists as onboarding |
| Network and Coffee World tab names | `src/App.tsx` | `const networkTabs =` (~line 27) | Rename or reorder tabs; `worldTabs` is the next line (routes are in the same file) |
| Member card layout | `src/features/network/MemberCard.tsx` | `export function MemberCard` (~line 22) | Avatar, name, role, headline, skills, Connect button |
| Connect / Disconnect behaviour | `src/features/network/NetworkContext.tsx` | `const connect =` (~line 25) | Instant in this prototype; a backend would add requests |
| Publish-opportunity rules and messages | `src/pages/Collaborate.tsx` | `const submit` (~line 26) | Minimum lengths and wording |
| Opportunity card layout | `src/features/network/OpportunityCard.tsx` | `export function OpportunityCard` (~line 8) | Order of type, title, author, skills |
| Profile contributions block | `src/pages/People.tsx` | `Contributions` (~line 58) | Counts come from sample posts/replies of the same name |

### Coffee World (`/app/world/...`)
| What | File | Where | Change |
|---|---|---|---|
| Sample rooms (topic, idea and challenge rooms) | `src/data/mock/world.ts` | `export const rooms` (~line 12) | Edit name, description, capacity and member count; a room is Full when count reaches capacity |
| Challenge schedule and steps | `src/data/mock/world.ts` | `id: 'challenge-customers'` (~line 21) | startOffsetDays (days from today), durationDays, steps, finishers |
| Sample events and their schedule | `src/data/mock/world.ts` | `export const events` (~line 34) | startOffsetHours (hours from now) decides Upcoming, Live or Completed |
| Sample messages and ideas | `src/data/mock/world.ts` | `export const seedMessages` (~line 50) | Edit text; `thread` is a room, idea or event id |
| Join / leave rules (full rooms) | `src/features/world/WorldContext.tsx` | `const toggleRoom` (~line 26) | Guard that blocks joining a full room |
| Join button wording and feedback | `src/features/world/JoinButton.tsx` | `export function JoinButton` (~line 6) | Labels come from the callers (RoomCard.tsx and Events.tsx) |
| Message list and write box (minimum length) | `src/features/world/Messages.tsx` | `export function Messages` (~line 12) | 3-character minimum in `submit` |
| Room card layout and badges | `src/features/world/RoomCard.tsx` | `export function RoomCard` (~line 38) | Badges, description, member count, join button |
| Challenge progress panel | `src/pages/Rooms.tsx` | `function ChallengePanel` (~line 43) | Community and personal progress bars |
| Idea sharing form and rules | `src/pages/Rooms.tsx` | `function IdeaBoard` (~line 85) | Minimum lengths and messages |
| Event cards, filters and sorting | `src/pages/Events.tsx` | `export function EventDirectory` (~line 42) | Live first, upcoming soonest first, completed latest first |
| Live discussion layout and the prototype notice | `src/pages/Events.tsx` | `Live discussion (simulated prototype)` (~line 96) | Banner text and the two-column layout |

### Images
There are no photos. The only image slot is the logo (above). Icons are two inline SVGs in `<svg` (~line 32).

## C. Navigation and links
| Task | Where |
|---|---|
| Add a public nav link | `links` array in `src/components/layout/Header.tsx` (~line 8) |
| Add a sidebar link | `nav` array in `src/layouts/AppShell.tsx` (~line 12) |
| Change where a button goes | the `to="..."` prop on `<ButtonLink>` (e.g. Landing.tsx) |
| Add a new page | 1) create `src/pages/MyPage.tsx` 2) import it and add `<Route path="..." element={<MyPage />} />` in `src/App.tsx` (`<Route path="app"` (~line 40) is the logged-in group) 3) add a link |
| Top bar of the logged-in app | `<header>` in `src/layouts/AppShell.tsx` |

## D. Forms and interactions
| What | File | Where |
|---|---|---|
| Login/signup validation messages | `src/pages/AuthPage.tsx` | `submit` function, `const submit` (~line 22) |
| Error text style ("Fix this:" prefix) | `src/components/ui/Input.tsx` | `Fix this` (~line 20) |
| Show-password toggle | `src/pages/AuthPage.tsx` | state `show`, checkbox "Show password" |
| Input look (height, border) | `src/components/ui/Input.tsx` | `className` on <input> |
| New-post form (collapsed by `open` state) and its messages | `src/features/feed/CreatePost.tsx` | `submit`, `const submit` (~line 28) |
| Post types in the dropdown | `src/data/mock/posts.ts` | `export const postTypes` (~line 2) |
| Search box action | `src/layouts/AppShell.tsx` | `onSubmit` of the search <form> |
| Search matching rules | `src/pages/Discover.tsx` | `const hits =` (~line 18) |
| Filter chips (post type, role, skill, industry...) | `src/components/ui/FilterChips.tsx` | `export function FilterChips` (~line 4) |
| Topic (tag) filter in a space | `src/pages/Feeds.tsx` | `tag` state inside `SpaceFeed` |
| Error screen shown for unexpected errors | `src/components/ErrorBoundary.tsx` | `render` |
| Helpful button | `src/features/feed/FeedContext.tsx` | `const toggleHelpful` (~line 57) |
| Replies and reply-to-reply | `src/pages/PostDetail.tsx` | `Reply` (`function Reply` (~line 11)) and `node` (`const node =` (~line 30)) |
| Accept as advice | `src/pages/PostDetail.tsx` (button) + `FeedContext.tsx` `acceptComment` |
| Join / Leave a space | `src/pages/Feeds.tsx` buttons call `save({ spaces: ... })` from AuthContext |
| Landing space tabs | `src/features/landing/SpaceExplorer.tsx` |

## E. Responsive design
There are no custom `@media` width queries. Responsiveness uses Tailwind prefixes inside `className`: `sm:` from 640px, `md:` from 768px, `lg:` from 1024px. Un-prefixed classes = mobile first. The only `@media` rule is reduced motion (`@media (prefers-reduced-motion` (~line 67)).
| Behaviour | File | Where |
|---|---|---|
| Landing hero: 1 column on phone, 2 on `md` | `src/pages/Landing.tsx` | `md:grid-cols-[1.1fr_0.9fr]` (~line 13) |
| Public menu: full bar on `md`, hamburger below | `src/components/layout/Header.tsx` | `hidden ... md:flex`, `md:hidden` |
| App layout: sidebar from `md`, right panel from `lg` | `src/layouts/AppShell.tsx` | `md:grid-cols-[12rem_1fr] lg:grid-cols-[12rem_1fr_17rem]` (~line 60) |
| Right panel: under the page content on phones, under it in the right column on tablet, third column from `lg` | `src/layouts/AppShell.tsx` | `md:col-start-2 lg:col-start-auto` in `RightPanel` |
| Search box: full-width second row on phones, inline in the top bar from `sm` | `src/layouts/AppShell.tsx` | `order-last w-full sm:order-none` on the search form |
| Sidebar: 3-column grid of links on phones, vertical list from `md` | `src/layouts/AppShell.tsx` | `grid grid-cols-3 ... md:flex md:flex-col` on the `<nav>` |
| Space tabs: horizontal on phone, vertical on `md` | `src/features/landing/SpaceExplorer.tsx` | `md:flex-col`, `md:grid-cols-[17rem_1fr]` |
| Page width limit | most layouts | `max-w-6xl` (1152px) |
