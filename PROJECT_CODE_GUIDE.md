# PROJECT_CODE_GUIDE

Every path below exists in this project. "Safe to edit" = you can change the text/values without breaking other files. "Ripple" = what else is affected.

## Run it
```
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
```
Do not open index.html by double-click: the app needs the dev server. Environment variables: only `VITE_PUBLISH` (in `.env.publish`, a build-mode switch, not a secret). No API keys, no external services.

## Tree
```
coffee-corner/
├── index.html                 page shell + blank-page help message
├── package.json / package-lock.json   dependencies and scripts
├── vite.config.ts             build settings (+ single-file build for hosted preview)
├── tsconfig.json              TypeScript settings
├── .env.publish               VITE_PUBLISH=1 (used only by `vite build --mode publish`)
├── README.md, PROJECT_PROGRESS.md     run notes, development log
├── public/brand/              folder for the official logo file (logo-mark.svg is NOT there yet)
└── src/
    ├── main.tsx               entry point
    ├── App.tsx                all routes
    ├── styles/index.css       design tokens, fonts, global rules
    ├── data/                  fixed content and sample data
    │   ├── spaces.ts          the six Coffee Spaces
    │   ├── onboarding.ts      roles and skills
    │   └── mock/
    │       ├── posts.ts       sample posts, replies, leaders, notifications (fictional)
    │       ├── network.ts     sample members, startups, opportunities (fictional)
    │       └── world.ts       sample rooms, challenges, events, messages, ideas (fictional)
    ├── components/
    │   ├── ui/                Button, Card, Badge, Chip, Input, XPBar, ProgressBar, Avatar, FilterChips, EmptyState, index.ts
    │   ├── ErrorBoundary.tsx  recovery screen for unexpected errors
    │   └── layout/            Header, Footer, Logo, SkipLink
    ├── layouts/               MarketingLayout (public), AppShell (logged-in), SectionLayout (tabs for Network and Coffee World)
    ├── utils/lists.ts         toggle() and matches() helpers
    ├── features/
    │   ├── auth/              AuthContext, ProfilePreview
    │   ├── feed/              FeedContext, PostCard, CreatePost
    │   ├── network/           NetworkContext, MemberCard (+ConnectButton), OpportunityCard
    │   ├── world/             WorldContext, JoinButton, Messages, RoomCard (+RoomJoin, Participants)
    │   └── landing/           HeroDemo, SpaceExplorer
    └── pages/                 Landing, AuthPage, Onboarding, Account, Feeds, PostDetail,
                               Discover, Notifications, Progress, NotFound,
                               People, Startups, Collaborate, Connections, Rooms, Events
```
Not present (do not look for them): `hooks/` or `services/` folders, a `/brand` page (removed), real logo asset, tests.

## File reference
| File | Purpose | Used by | Safe to edit? | Ripple |
|---|---|---|---|---|
| `index.html` | Page shell, tab title, description, blank-page message | Browser | Title/description yes; keep `<div id="root">` and the module script | Whole site |
| `src/main.tsx` | Starts React, wraps Router + AuthProvider | index.html | Avoid | Breaks everything if wrong |
| `src/App.tsx` | List of routes | main.tsx | Yes, to add pages | Navigation |
| `src/styles/index.css` | Brand colours, fonts, radius, shadow, global rules | Every file (Tailwind classes) | Colours/fonts yes | Whole site look |
| `src/data/spaces.ts` | Six spaces: name, tagline, description, categories | Landing, Onboarding, Feeds, PostCard, CreatePost, Discover, AppShell, ProfilePreview | Text yes; keep `slug` values | Space URLs and saved memberships use `slug` |
| `src/data/onboarding.ts` | Roles, skills | Onboarding | Yes | Saved profiles keep old values |
| `src/data/mock/posts.ts` | Sample posts/replies/leaders/notifications | FeedContext, Progress, Notifications, Feeds | Yes (fictional text) | Counts, trending tags, search |
| `src/components/ui/*` | Shared building blocks | Almost every page | Careful | Changing one changes all uses |
| `src/components/layout/Header.tsx` | Public top bar | MarketingLayout | Yes | Public pages only |
| `src/components/layout/Footer.tsx` | Public footer | MarketingLayout | Yes | Public pages only |
| `src/components/ErrorBoundary.tsx` | Friendly screen when something unexpected fails | main.tsx | Yes (text) | Whole app |
| `src/components/layout/SkipLink.tsx` | Keyboard "skip to content" link | MarketingLayout, AppShell | Yes | Both layouts |
| `src/components/layout/Logo.tsx` | Wordmark + logo image slot | Header, Footer, AppShell | Yes | All logo spots |
| `src/layouts/MarketingLayout.tsx` | Public page frame, scroll behaviour | App.tsx | Careful | Public pages |
| `src/layouts/AppShell.tsx` | Logged-in frame: top bar, sidebar, right panel, redirects | App.tsx | Links/text yes | Every /app page |
| `src/features/auth/AuthContext.tsx` | Login state + localStorage accounts | main.tsx, Header, AuthPage, Onboarding, Feeds, AppShell | Avoid unless you know why | Login, onboarding, spaces |
| `src/features/auth/ProfilePreview.tsx` | Profile card | Onboarding, Account | Yes | Two places |
| `src/features/feed/FeedContext.tsx` | Posts, replies, helpful, XP rules | AppShell (provider), most /app pages | XP numbers yes | XP, quests, badges |
| `src/features/feed/PostCard.tsx` | One post in a list | Feeds, Discover, PostDetail | Yes | Every list of posts |
| `src/features/feed/CreatePost.tsx` | New post form | Feeds | Yes | Main feed + space pages |
| `src/features/landing/HeroDemo.tsx` | Interactive card on landing | Landing | Yes | Landing only |
| `src/features/landing/SpaceExplorer.tsx` | Space tabs on landing | Landing | Yes | Landing only |
| `src/data/mock/network.ts` | Sample members, startups, opportunities and the industry/stage/type lists | People, Startups, Collaborate, Connections pages, OpportunityCard | Text yes; keep ids unique | Profiles, links, filters |
| `src/features/network/*` | Connection and opportunity state (saved in browser), member and opportunity cards | Network pages, Account page | Careful | All network pages |
| `src/layouts/SectionLayout.tsx` | Tabs + prototype notice for a group of pages (Network, Coffee World) | App.tsx | Yes | Both sections |
| `src/data/mock/world.ts` | Sample rooms, challenges, events, messages, ideas and the state helpers (roomState, challengeStatus, eventState) | Coffee World pages | Text yes; keep ids unique | Room and event pages, filters |
| `src/features/world/*` | Joined rooms/events, messages, ideas and challenge progress (saved in browser), join button, message list, room card | Rooms and Events pages | Careful | All Coffee World pages |
| `src/components/ui/ProgressBar.tsx` | Progress track used by XPBar and challenges | XPBar, Rooms page | Careful | XP and challenge bars |
| `src/utils/lists.ts` | `toggle` and `matches` helpers | Onboarding, Discover, Network pages | Avoid | Search and multi-select everywhere |
| `src/components/ui/Avatar.tsx`, `FilterChips.tsx`, `EmptyState.tsx` | Shared avatar letter, filter chip row, empty message box | Profiles, feeds, network pages | Careful | Many pages |
| `src/pages/*.tsx` | One file per screen (see PAGE_COMPONENT_MAP.md) | App.tsx | Yes | That screen |
| `vite.config.ts` | Build plugins | npm scripts | Avoid | Build |
