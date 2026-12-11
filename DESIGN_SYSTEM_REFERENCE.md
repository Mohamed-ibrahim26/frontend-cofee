# DESIGN_SYSTEM_REFERENCE

## Colours (defined in `src/styles/index.css`)
| Name | HEX | Defined at | Used as |
|---|---|---|---|
| Espresso | #30251F | `--cc-espresso` (~line 8) | text, primary hover |
| Coffee Brown | #76543C | `--cc-coffee` (~line 9) | primary |
| Caramel | #C99B6B | `--cc-caramel` (~line 10) | secondary, XP |
| Warm Cream | #F4EBDD | `--cc-cream` (~line 11) | background |
| Soft White | #FFFCF7 | `--cc-white` (~line 12) | surface |
| Sage Green | #82947A | `--cc-sage` (~line 13) | success |

Semantic tokens (`@theme inline`, ~line 17): primary, primary-strong, secondary, background, surface, text, muted, border, success. Tailwind classes: `bg-primary`, `text-muted`, `border-border`, etc.

**Difference from the approved palette:** `muted` (text) and `border` are not brand HEX values; they are mixes of Espresso and Warm Cream (68% and 14%). There is no error colour in the brand palette, so errors use a darker border plus the text "Fix this:". Needs a decision.

## Typography
Headings: Outfit; body: Inter (both self-hosted via `@fontsource-variable`, imported at the top of the CSS). Set in `--font-heading` / `--font-body` and applied in `@layer base` (`h1..h4 { font-family }`, `body`). Sizes are Tailwind classes: page titles `text-4xl`–`text-6xl` (landing), `text-3xl`/`text-2xl` (pages), section titles `text-xl`, body `text-base`, hints `text-sm`/`text-xs`. Weights: `font-semibold` headings, `font-medium` buttons/labels.

## Buttons (`src/components/ui/Button.tsx`)
primary: Coffee Brown bg, Soft White text, hover Espresso. secondary: Caramel bg, Espresso text, hover `brightness-95`. ghost: Soft White bg, border, hover border Coffee Brown. Sizes md 40px, lg 48px. Radius `rounded-control` (10px). Press effect `active:translate-y-px`. Disabled: 50% opacity.

## Other components
Card: `rounded-card border border-border bg-surface shadow-soft`. Badge: pill, tones neutral/xp/success. Chip: pill toggle, at least 40px high, selected = Coffee Brown fill. Input: 44px high, label above, hint/error below. XPBar: 10px track, Caramel fill.

## Shape, shadow, spacing
Radius: card 14px (`--radius-card`), control 10px (`--radius-control`), pills fully rounded. Shadow: one `--shadow-soft`. Spacing: Tailwind scale (4px steps); page padding `px-5`, sections `py-14 md:py-20`, max width `max-w-6xl`.

## Icons
No icon library. Only two inline SVGs (menu open/close) in `Header.tsx`.

## Hover, focus, animation
Hover: colour/border changes (`transition-colors`, 150ms on buttons). XP bar width animates 500ms ease-out. Keyboard focus: 2px Coffee Brown outline (`:focus-visible`, ~line 65). `prefers-reduced-motion` shortens all animations (~line 67). No page-transition animations yet.

## Logo
Official logo file not supplied; `Logo.tsx` shows the wordmark and loads `public/brand/logo-mark.svg` if it exists. The logo was never redrawn.
