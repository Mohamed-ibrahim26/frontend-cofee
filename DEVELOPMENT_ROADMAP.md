# DEVELOPMENT_ROADMAP

**Progress: Stage 1 DONE (1.1 to 1.5, tested). Stage 2 DONE (2.1 to 2.5, tested). Stage 3 (accessibility) mostly done: placeholder contrast, post h1, skip link, announced errors; focus management after route changes still open. Networking and Startup Discovery (people, profiles, connections, startups, collaboration board) is built and tested. Interactive Coffee World (rooms, ideas, challenges, events, simulated live discussion) is built and tested. Next: community and gamification completion.**

Principle: fix what already exists before adding anything new. Each item is small, testable and stops for your review. Effort: S under 1 hour, M a few hours, L a day or more. Nothing starts until you approve it.

## Stage 1: Correctness (fix existing bugs)
| # | Task | Why | Effort | Done when |
|---|---|---|---|---|
| 1.1 | **Sign-up must never overwrite an existing account.** Block duplicate emails and show "An account with this email exists. Log in instead." with a link. | B1: data loss in the foundation everything else relies on | S | Signing up twice with one email keeps the first profile, spaces and XP; message shown; tested |
| 1.2 | Persist posts, replies, helpful marks and accepted advice per account in the browser. | B3: content vanishes, post links 404, XP history refers to missing posts | M | Reload keeps your posts; their links open |
| 1.3 | Make Accepted Advice usable (needs your decision). Options: (a) a clearly labelled sample responder replies once to your post, (b) let the asker accept any reply on any post you author, including seeded demo threads, (c) leave it for the backend phase. | B2: core blueprint loop is unreachable | M | You can accept a reply and see the badge; XP rules documented |
| 1.4 | Add an app-wide error boundary with a friendly error screen, plus loading and error states for lists. | B4: any runtime error = blank screen | M | A thrown error shows a recovery screen, not white |
| 1.5 | Remove the unused import and block marking your own post helpful. | Low-risk cleanup, B7 | S | `tsc --noUnusedLocals` clean |

## Stage 2: Tablet and mobile parity
| # | Task | Effort |
|---|---|---|
| 2.1 | Search reachable on phones (icon opens a search field) | S |
| 2.2 | Mobile navigation: bottom tab bar or a clear menu so Notifications and Profile are visible; no cut-off labels | M |
| 2.3 | Collapse Create Post into a "Start a conversation" button that opens the form | M |
| 2.4 | Show trending, your spaces and quests on tablet/phone (stacked section or a Home tab) | M |
| 2.5 | Raise primary tap targets (chips, links, menu items) to 44px | S |

## Stage 3: Accessibility
Placeholder contrast to at least 4.5:1; add an `<h1>` to post detail; skip link and focus management in the app shell; announce form errors; verify with a keyboard-only pass and a screen reader. Effort M.

## Stage 4: Feedback and UX polish
Toast confirmations for posting, replying and earning XP (with the reason); level-up moment; notification bell with count in the top bar; save notification read state; avatars and timestamps on posts; Save action; onboarding completion screen. Effort M–L.

## Stage 5: Code quality
Split `Feeds.tsx` and move XP into its own provider/hook; extract the shared selectable-card and field styles; reformat the very long lines; add a `services/` layer in front of mock data; add Prettier + ESLint; add a Playwright smoke test for the main journey (sign up, onboard, join, post, reply, XP). Effort L.

## Stage 6: Close blueprint gaps in Phases 2–4
Sidebar and right panel per blueprint (Networking, Quests, Leaderboard, Profile summary with XP, Suggested Members, Daily Quests); trending discussions per space; global and weekly leaderboards; daily/weekly quests; Pending Review and Reported states; Helpful contribution indicators; reputation display. Effort L.

## Stage 7: New phases
Phase 5 Networking & Startups, Phase 6 Interactive Coffee World, Phase 7 Polish & Launch (formal journey testing, accessibility and responsive sign-off, launch checklist).

## Final design stage (postponed by owner)
Official logo integration, favicon and brand assets, optional brand kit page. Requirements are already documented in `LOGO_AUDIT.md`.

## Backend dependencies (not in front-end scope)
Real authentication and passwords, stored posts/comments, shared XP/reputation/leaderboards, notifications, messaging, moderation and reporting.

## Next recommended task
Community and gamification completion: XP for participation in rooms, challenges and events (with limits so it cannot be farmed), weekly and global leaderboards, daily/weekly quests, level-up moments, notification bell with count, saved posts, trending discussions per space. Then the final regression pass and documentation update. Messaging UI, profile editing and privacy controls from Phase 5 remain open.
