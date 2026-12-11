# CURRENT_PROJECT_AUDIT

Read-only audit of the existing Coffee Corner front end (Phases 1–4 partial). No code, logo, design or assets were changed. The official logo is postponed to the final design stage and is excluded from this audit.

## Status update after the first execution session
Re-tested at 390/820/1280 px: 19 browser checks passed, no console errors, production build and `tsc --noUnusedLocals` clean.
| Audit item | Result |
|---|---|
| B1 duplicate sign-up overwrote accounts | FIXED and tested (case-insensitive; profile and spaces preserved; message shown) |
| B2 Accept as advice unreachable | FIXED and tested using one clearly labelled sample reply on your own post; sample member earns 20 XP on the sample leaderboard. Real answerer XP needs a backend |
| B3 posts/replies lost on reload, post links 404 | FIXED and tested (saved per account in the browser; post URL works after reload) |
| B4 blank screen on errors | FIXED (error boundary tested by forcing an error). Loading states not added: all data is local and instant |
| B5 mobile search / side panel / nav truncation / tall create form | FIXED and tested (search on its own row, nav grid, side panel stacked, create form collapsed) |
| B7 self-helpful | FIXED (own posts show "Your post") |
| Placeholder contrast, post h1, skip link in app, announced field errors, 40px chips, unused import, duplicated classes | FIXED |
| Open: B6 any password logs in (prototype), notifications read state, dense long lines, no linter/tests, no focus management on route change, services layer | OPEN, see roadmap |
Phase 5 networking features were added afterwards (see `PROJECT_STATUS.md`). The sections below describe the state at the time of the original audit.

## 0. Method and coverage
- **Automated browser checks (Chromium):** 13 routes at desktop 1280px, tablet 820px and mobile 390px, measuring horizontal overflow, console errors, headings and tap-target sizes; screenshots reviewed for mobile and tablet.
- **22 functional checks** on a fresh account: redirects, login/validation, helpful, join/leave, duplicate post, replies, reload persistence, notifications, empty search, logout/login, keyboard tabs, labels.
- **Contrast calculations** (WCAG ratios) for the main colour pairs.
- **Code review:** structure, duplication, unused code, strictness, tooling.
- **Compared with:** the Project Master Blueprint (Phases 1–7, dashboard layout, post principles) and `CLAUDE.md`.
- **Not covered:** real phones/tablets, Safari and Firefox, screen readers, landscape, 200% zoom, slow networks, automated test suites (none exist).

## 1. Summary
| Area | Rating | One-line verdict |
|---|---|---|
| Architecture | Good | Clean feature folders, strict TypeScript, tokens centralised; no services layer yet |
| Pages & navigation | Good on desktop | 13 routes work; navigation is weaker on mobile |
| UI/UX consistency | Good | One visual language; feedback and loading states missing |
| Functionality | Fair | Core journey works; 1 data-loss bug and 1 unreachable feature |
| Bugs | 2 high, several medium | See section 5 |
| Responsive | Fair | No overflow at any size, but mobile loses search and side content |
| Code quality | Fair | Readable structure, but very dense lines, duplication, no tests/lint |
| Blueprint coverage | Phases 1–3 mostly, 4 partial, 5–7 none | See section 8 |

What works well: zero console errors on all pages and sizes; no horizontal overflow at 390/820/1280; one consistent colour/type system; keyboard-operable tabs; every form field has a label; reduced-motion respected; duplicate/short posts and replies are blocked; redirects between logged-out, onboarding and app states behave correctly.

## 2. Architecture and structure
- Folders: `components/ui`, `components/layout`, `layouts`, `features/{auth,feed,landing}`, `pages`, `data`, `styles`. Reasonable and consistent with `CLAUDE.md`.
- **Gap:** no `services/` layer. Pages and contexts import mock data directly (`FeedContext` reads `seedPosts`), so replacing mock data with an API later touches the contexts. `CLAUDE.md` asks for UI, logic and data to be separated and mock data to sit behind an interface.
- **Gap:** `src/hooks/` is an empty folder.
- `FeedContext.tsx` combines posts, replies, helpful marks, accepted advice and the XP ledger in one provider; XP is a separate concern and will grow in Phase 4.
- `pages/Feeds.tsx` holds three pages (`MainFeed`, `SpacesDiscovery`, `SpaceFeed`).
- State: React context plus localStorage. Appropriate for a prototype; persistence is inconsistent (see B3).
- Build: Vite 8, React 19, Tailwind 4; bundle ~276 KB JS (~88 KB gzip), acceptable.
- Hosted preview uses an in-memory router, so addresses do not change and refresh returns to the landing page.

## 3. Pages and navigation
| Route | Works | Notes |
|---|---|---|
| `/` | Yes | Hero demo, space tabs (keyboard works), XP vs Reputation |
| `/signup`, `/login` | Yes | Validation OK; see B1 and M1 |
| `/onboarding` | Yes | 5 steps with progress; no completion/success screen |
| `/app` | Yes | Joined spaces only, type filter, create post |
| `/app/spaces`, `/app/spaces/:slug` | Yes | Independent feeds, Join/Leave, tag + type filters, top contributors |
| `/app/posts/:id` | Yes | Replies and nested replies; no `<h1>`; user posts 404 after reload |
| `/app/search` | Yes | Explore when empty, results with `?q=` |
| `/app/notifications` | Partly | Static sample items; read state not saved |
| `/app/progress` | Yes | Level, quests, badges, history, sample leaderboard |
| `/app/profile`, unknown URLs | Yes | 404 page works inside and outside the app |

Navigation observations:
- Sidebar: Home, Coffee Spaces, Explore, Progress, Notifications, Profile. The blueprint sidebar is Home, Coffee Spaces, Explore, Networking, Quests, Leaderboard, Profile. Notifications and profile access are not in the top bar as the blueprint describes (no bell, no count).
- No breadcrumbs; post detail has a "Back to space" link only.
- On mobile the sidebar becomes a horizontally scrolling strip; "Notifications" is cut off ("Noti") with no scroll hint, and "Coffee Spaces" wraps onto two lines.

## 4. UI/UX quality and consistency
Strengths: calm, premium look; consistent spacing, 14px/10px radii, a single soft shadow; clear hierarchy; palette matches the approved brand.
Issues:
- **No feedback after actions:** posting, replying, earning XP and levelling up give no confirmation. The blueprint says XP should be shown when earned.
- **Create Post is always expanded** at the top of every feed. On tablet/mobile it fills the first screen and pushes content down.
- **No loading or error states anywhere** (all data is synchronous). `CLAUDE.md` requires loading, empty and error states; empty states exist, the other two do not.
- Posts lack avatar and timestamp; no Save action (blueprint post principles).
- Error styling uses a heavier border plus "Fix this:" because the palette has no error colour (decision pending).
- Native `<select>` elements are only lightly styled.

## 5. Bugs and technical issues
**Severity: High**
- **B1. Sign-up with an existing email silently overwrites that account.** `signUp` (src/features/auth/AuthContext.tsx, `signUp:` line 48) builds a new empty profile and saves it under the same email. Reproduced: an onboarded account with joined spaces was reset to `onboarded: false`, `spaces: []`, new name. `AuthPage.submit` never checks whether the email exists.
- **B2. "Accept as advice" cannot be used.** Only the author of a post can accept, and only for posts created in this session (`PostDetail` `mine` rule). Posts you create never receive replies from other people (no other users exist), and seeded posts belong to sample authors. So the Accepted Advice loop, a core blueprint idea, cannot be exercised. It also gives no XP to the answerer.

**Severity: Medium**
- **B3. Inconsistent persistence.** Profile, joined spaces and XP persist; posts, replies and helpful marks do not. After reload your posts vanish, a link to your post shows the 404 page, and the XP history still mentions posts that no longer exist.
- **B4. No global error handling.** There is no error boundary or `errorElement`. Any runtime error produces a blank white screen (the white screen already reported earlier came from opening the file directly; the fallback message covers only that case).
- **B5. Mobile loses features:** the search box is hidden below 640px; the right panel (trending, your spaces, quests link) is hidden below 1024px, so tablet and phone users cannot see trending topics.
- **B6. Log in accepts any password** (documented prototype behaviour). Anyone using the same browser can enter any account with just the email.
- **B7. Self-helpful:** a user can mark their own post helpful (no rule against it); not tied to XP yet.

**Severity: Low**
- Notification read state is not saved; notifications are static.
- `Card` is imported but unused in `pages/Onboarding.tsx` (flagged by `tsc --noUnusedLocals`).
- Hosted preview cannot deep-link or keep the address (hosting limitation).

## 6. Responsive design
| Width | Result |
|---|---|
| 1280 desktop | All 13 routes fine: sidebar, content, right panel, search |
| 820 tablet | Good: sidebar + content + search; right panel hidden; Create Post form tall |
| 390 mobile | No overflow, no errors; no search; sidebar becomes a scroll strip that cuts off labels; Create Post fills the first screen; many controls under 40px |
Tap targets: filter chips and small links measure ~32px tall or less (WCAG 2.2 minimum is 24px, 44px is the recommended comfortable size). Counts of controls under 40px per page: 11–36 on desktop/tablet, 1–22 on mobile.

## 7. Accessibility and code quality
**Accessibility**
- Contrast (ratios): body muted text on cream 4.87 (pass), on white 5.62 (pass); white on primary 6.61 (pass); espresso on caramel 5.95 (pass); links 5.73 (pass); **input placeholder 2.99 (fail, needs 4.5)**; Sage Green is never used as text (it would be 2.75 on cream).
- Post detail has no `<h1>` (title is an `<h3>` in the card).
- `AppShell` has no skip link (the public layout has one); no focus management after route changes; field errors in `Input` are linked with `aria-describedby` but are not announced live.
- Positive: labels on all inputs, focus ring, arrow-key tabs, reduced-motion.

**Code quality**
- TypeScript strict mode is on and the build is clean; no `any` abuse; no `dangerouslySetInnerHTML`.
- **Very dense lines:** `Onboarding.tsx` and `data/mock/posts.ts` have 12 lines over 160 characters; `Progress`, `Feeds`, `AppShell` have 6 each. Hard to read and review.
- **Duplication:** the "selectable card" button classes are repeated twice in `Onboarding.tsx`; the field classes are duplicated in `ui/Input.tsx` and `CreatePost.tsx`; Join/Leave logic appears in two places in `Feeds.tsx`.
- **Tooling:** no ESLint, no Prettier, no automated tests, no CI. README is minimal.
- Reusable UI kit is small and good (Button, Card, Badge, Chip, Input, XPBar); there is no shared Select, Modal, Avatar or Toast yet.

## 8. Missing features compared with the Blueprint
**Phase 1:** brand kit page (removed on request); icon set; logo (postponed to final stage).
**Phase 2:** onboarding completion/success state; success states in forms.
**Phase 3:** post avatar and timestamp, Save; Suggested Members, Profile Summary + XP/Level and Daily Quests in the right panel; trending discussions per space; notification bell in top bar; sidebar entries Networking, Quests, Leaderboard; loading states.
**Phase 4:** global and weekly leaderboards; daily/weekly quests (only a fixed list exists); level-up and achievement moments; Pending Review and Reported Contribution states; Accepted Advice XP (blocked by B2); daily XP limits beyond the reply cap; reporting/appeal UI.
**Phase 5:** all (startup directory and profiles, people/mentor profiles, connections, collaboration requests, co-founder discovery, messaging UI, privacy controls).
**Phase 6:** all (Coffee Rooms, avatars, idea/challenge rooms, events, live UI).
**Phase 7:** formal responsive, accessibility and journey testing; success/error states; launch checklist.
Backend dependencies (everything is front-end only): real accounts and passwords, saved content, shared leaderboards and reputation, real notifications, messaging, moderation.

## 9. Decisions needed from you
1. How should "Accepted Advice" be demonstrated without other real users? (see roadmap item 1.3)
2. Should the palette get a dedicated error colour?
3. Should posts/replies be saved in the browser (localStorage) so they survive reload?
