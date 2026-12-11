# PROJECT_STATUS

No backend, database, API or real authentication exists. "Tested" = checked by me with an automated Chromium browser at 1280, 820 and 390 px wide (19 feed/auth checks, 38 network checks and 43 Coffee World checks, plus the earlier audit run). Safari/Firefox, real devices and screen readers were not tested. There are no automated test files in the repository.

| Feature | Status | Storage |
|---|---|---|
| Landing page, space tabs, demo card | Frontend demo, tested | none |
| Sign up (blocks an existing email, case-insensitive) | Frontend demo, tested | localStorage |
| Log in | Frontend demo, tested; password is checked for length only, never stored | localStorage |
| Onboarding (5 steps) | Frontend demo, tested | localStorage |
| Main feed, six independent space feeds | Frontend demo, tested | browser, per account |
| Join / Leave a space | Frontend demo (used in earlier tests) | localStorage |
| Create post (collapsed form, validation, duplicate block, success message) | Frontend demo, tested | browser, per account |
| Posts, replies, helpful marks, accepted advice survive reload; post links work after reload | Frontend demo, tested | browser, per account |
| Replies and replies-to-replies | Frontend demo, reply tested | browser, per account |
| Accept as advice | Frontend demo, tested. Uses one clearly labelled sample reply ("Sample member (demo)") because no other users exist. The sample member gets 20 XP on the sample leaderboard | browser, per account |
| Helpful (cannot mark your own post) | Frontend demo, tested for own-post rule | browser, per account |
| Search, tag and type filters | Frontend demo, search tested | browser |
| XP, levels, quests, badges, history, top-bar XP chip | Frontend demo, tested; point values are placeholders | browser, per account |
| Leaderboard (sample people + you), Coffee Coins, Reputation | Visual demo only: sample people, Coins = XP/10, Reputation shows 0 | none |
| Notifications | Static sample text; read state not saved | none |
| Error screen for unexpected errors | Implemented, tested by forcing an error | none |
| Responsive layout | Tested at 390/820/1280: no overflow, nav not cut, search and side content reachable | |
| Accessibility basics | Placeholder contrast fixed (4.87+), h1 on post page, skip link in both layouts, errors announced; not audited with a screen reader | |
| Loading states | Not needed yet: all data is local and instant. Add when a real API exists | |
| Official logo | Postponed to the final design stage | |
| People directory: search + filters by role, skill and interest; empty state with clear button | Frontend demo, tested | none (sample members) |
| Member profiles: headline, role, skills, interests, experience, contributions counted from sample posts/replies, startups, open opportunities | Frontend demo, tested | none (sample members) |
| Connections: Connect / Disconnect, status badge, connections list, empty state, count on your profile | Frontend demo, tested. Connecting is instant; no requests or approvals exist | browser, per account |
| Startup directory: search + industry and stage filters; startup profiles with founder card and opportunities | Frontend demo, tested | none (sample startups) |
| Co-founder and collaboration board: browse, search, filter by type and skill, publish (validated), your items marked "Yours" | Frontend demo, tested; published items persist after reload | browser, per account |
| Messaging, reporting/blocking, privacy controls, real contact requests | Not implemented; require a backend | |
| Coffee World entry and Rooms: 6 topic rooms (AI, Startups, Marketing, Investment, Technology, Business) with categories, descriptions, member counts, search, Joined/Available/Full states and filter | Frontend demo, tested | joined rooms in browser, per account |
| Room pages: details, member list, join/leave with feedback, full-room blocking, discussion (join required to write) | Frontend demo, tested. Sample messages are fixed; yours are stored in this browser only; nobody else is online | browser, per account |
| Idea rooms: share ideas (validated), feedback thread per idea, participation required | Frontend demo, tested; ideas and feedback persist after reload | browser, per account |
| Challenge rooms: description, Upcoming/Active/Completed status, join/leave, community progress (sample), your own step progress | Frontend demo, tested; progress persists after reload. Ended challenges cannot be joined | browser, per account |
| Events: directory with Live/Upcoming/Completed and Registered filters, search, organizer, dates, register/cancel, full and closed states, event pages | Frontend demo, tested; registration persists after reload. Sample schedule is relative to the current time | browser, per account |
| Live discussion UI: Live badge, participant list with "In session" markers, message stream, writing for registered members | SIMULATED prototype, tested. No audio, video or real-time connection; no automatic messages; labelled as a prototype on screen | browser, per account |
| Real-time chat, audio/video, push or email reminders, attendance tracking, calendar export | Not implemented; require a backend and media services | |
| Community and gamification leftovers | Not implemented (see roadmap) | |
| Real accounts, shared content, real notifications, messaging, moderation | Requires backend integration | |

## Known issues
00. On phones the sidebar now has 8 links (3 rows). Coffee World dates are generated relative to the current time, so the sample live/upcoming/past mix refreshes on every load.
   Challenge progress, joins and messages give no XP yet (rewards are planned for the gamification stage). There are no loading or error states beyond the not-found page because all data is local and instant.
0. Your own profile has no experience field and is not listed in the People directory (sample members only). Profile editing does not exist yet.
   Sample member data is fixed: you cannot message, follow or contact them; on a phone the sidebar now shows 7 links in three rows.
1. Any password of 8+ characters logs in to an existing demo account (prototype only).
2. Notification read state is not saved.
3. Accepted advice only rewards sample members on the leaderboard; there is no real answerer.
4. XP and posts saved before this update (older storage key) are not carried over.
5. Dense long lines remain in `Onboarding.tsx`, `data/mock/posts.ts`, `Progress.tsx`, `Feeds.tsx`.
6. No focus management after route changes; no automated test suite or linter.
7. Hosted preview keeps its address in memory (no deep links, refresh returns to the landing page).
8. `npm audit` was clean in the build environment; recheck on your machine.
