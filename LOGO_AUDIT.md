# LOGO_AUDIT

Status: POSTPONED by the owner to the final design and branding stage. Waiting for the original logo asset. No logo, icon or symbol has been created, and none will be until the official file is supplied. Approved concept (unchanged): four circular outer nodes, overlapping curved connectors, one central coffee bean.

## 1. Where the logo appears today
| Location | File (line) | Current state |
|---|---|---|
| Public top bar | `src/components/layout/Header.tsx` (line 24, `<Logo />`) | wordmark text only |
| Public footer | `src/components/layout/Footer.tsx` (line 8, `<Logo size={24} />`) | wordmark text only |
| Logged-in top bar | `src/layouts/AppShell.tsx` (line 42, `<Logo />`) | wordmark text only |
All three use one component, `src/components/layout/Logo.tsx` (line 12 tries to load `/brand/logo-mark.svg`, line 13 is the text). Replacing the asset there updates all three spots.

## 2. Where the logo should appear but does not yet
- Browser tab icon (favicon): `index.html` has no icon link.
- Phone home-screen icon (apple-touch-icon) and social-share image (`og:image`): not set.
- Sign up / log in / onboarding pages: no logo above the form. Recommended.
- 404 page (`src/pages/NotFound.tsx`): none. Optional.
- Loading/splash screen: none exists yet.
- Brand kit / logo variations page: removed from the site on request. The blueprint's Phase 1 brand kit would show clear space and variants; keep that as a document or separate page if you want it.

## 3. Temporary or placeholder logos currently in use
- Wordmark: the words "Coffee Corner" typeset in Outfit (`Logo.tsx` line 13). This is plain text, not the official lockup, and should be replaced or paired with the official one.
- Hosted preview tab icon: the published preview page uses a coffee-cup emoji as its favicon. It was set when publishing, it is not in the project code, and it is a placeholder only. It is not the brand logo.
- No generic cup icon, network icon or invented symbol exists in the code. The only inline SVG is the menu/close icon in `Header.tsx`.

## 4. Asset structure
`public/brand/` exists and is empty (no logo, favicon or images anywhere in the project).

Recommendation:
- `src/assets/brand/` for logos the app displays (imported in `Logo.tsx`). Reason: files imported from `src/` are bundled into the single-file hosted preview, while a `/brand/...` path under `public/` will not load there. When the asset arrives, `Logo.tsx` should switch from the `/brand/logo-mark.svg` path to an import.
- `public/` (root or `public/brand/`) for files that must keep a fixed URL: `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` (180x180), `og-image.png` (1200x630).

Files to request from you (use the originals; nothing will be redrawn):
1. Logo symbol (SVG), colour
2. Full lockup with wordmark (SVG), horizontal
3. Light-on-dark and single-colour versions (SVG), if they exist
4. Any official clear-space and minimum-size rules
5. Favicon/app-icon exports, if the designer made them (otherwise they will be produced by scaling the original, not redrawing it)

## 5. Notes for the integration step
- If the official file already includes the wordmark, remove the separate text in `Logo.tsx` so the name does not appear twice. The image currently has `alt=""` because the text sits next to it; give the lockup the alt text "Coffee Corner" in that case.
- Keep the original proportions: set only width or height, never both unevenly.

## 6. Roadmap placement
Logo integration is postponed to the final design stage (see `DEVELOPMENT_ROADMAP.md`).
