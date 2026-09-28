---
name: Eduwisata Polinator -Pugung Raharjo
description: Warm-paper orange system for a megalithic-site pollinator museum, its public site, its CMS, and its on-site touch kiosk.
colors:
  paper: '#FFF7ED'
  surface: '#FFFFFF'
  surface-tint: '#FFE8D9'
  orange-200: '#FED7AA'
  orange-300: '#FDBA74'
  orange-400: '#FB923C'
  orange-500: '#F97316'
  orange-600: '#EA580C'
  orange-700: '#C2410C'
  orange-800: '#9A3412'
  orange-900: '#7C2D12'
  ink: '#431407'
  ink-muted: '#9A3412'
  on-dark: '#FFFFFF'
  accent-amber: '#F59E0B'
  iucn-lc: '#4A725D'
  iucn-nt: '#EBA741'
  iucn-vu: '#D05A3D'
  iucn-en: '#B91C1C'
  iucn-cr: '#7F1D1D'
  iucn-na: '#6B7280'
  danger: '#DC2626'
  warning: '#D97706'
  success: '#2B7A4B'
typography:
  display:
    fontFamily: 'Playfair Display, Georgia, serif'
    fontSize: 'clamp(2.25rem, 5vw, 3.75rem)'
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: 'normal'
  headline:
    fontFamily: 'Playfair Display, Georgia, serif'
    fontSize: 'clamp(1.75rem, 2.6vw, 2.75rem)'
    fontWeight: 600
    lineHeight: 1.2
  title:
    fontFamily: 'Playfair Display, Georgia, serif'
    fontSize: '1.25rem'
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: 'Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: 'Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.75rem'
    fontWeight: 700
    letterSpacing: '0.2em'
rounded:
  xs: '0.618rem'
  sm: '1rem'
  md: '1.5rem'
  lg: '1.618rem'
  xl: '2rem'
  '2xl': '2.618rem'
  full: '9999px'
spacing:
  gutter: '1rem'
  card: '2rem'
  section: '5rem'
  container: 'min(1400px, calc(100% - 2rem))'
  narrow: 'min(720px, calc(100% - 2rem))'
components:
  button-primary:
    backgroundColor: '{colors.orange-700}'
    textColor: '{colors.on-dark}'
    rounded: '{rounded.sm}'
    padding: '0.875rem 2rem'
  button-primary-hover:
    backgroundColor: '{colors.orange-800}'
    textColor: '{colors.on-dark}'
  button-outline:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.orange-500}'
    rounded: '{rounded.sm}'
    padding: '1rem 2rem'
  card:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.xl}'
    padding: '2rem'
  input:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.sm}'
    padding: '0.625rem 1rem'
  badge-iucn:
    backgroundColor: '{colors.iucn-lc}'
    textColor: '{colors.on-dark}'
    rounded: '{rounded.xs}'
    padding: '0.125rem 0.5rem'
  chip-eyebrow:
    backgroundColor: '{colors.surface-tint}'
    textColor: '{colors.orange-700}'
    typography: '{typography.label}'
    rounded: '{rounded.full}'
    padding: '0.375rem 1rem'
---

## Overview

**Creative north star: The Warm Field Notebook.** Cream paper, ink the colour of
dried soil, and a single bright orange that behaves like a highlighter -used to
mark what matters, never to fill the page. The system has to hold three very
different rooms at once: an editorial public website read on a phone, a dense
admin CMS read on a laptop, and a 32–55 inch touch panel read from two metres
away in daylight. The constant across all three is the paper, the ink, and the
orange; what changes is scale and density.

This file **documents the incumbent system as it exists in code**, extracted
from `src/app/globals.css` (Tailwind v4 `@theme`) and
`src/app/kiosk/kiosk-theme/tokens.ts`. It is a record, not a proposal. Where the
implementation contradicts itself, that is called out as a defect rather than
smoothed over -see `docs/audit-frontend.md`.

Surfaces and their visitor mode:

| Surface | Mode | Reading distance |
|---|---|---|
| `/` public website | Persuade | arm's length, phone to desktop |
| `/katalog`, `/edukasi`, `/tentang`, `/kunjungi`, `/kontak` | Read | arm's length |
| `/admin/*` | Operate | laptop, sustained sessions |
| `/kiosk` | Experience | 1–2 m, standing, touch only |

## Colors

**One accent, one canvas, one ink.** There is no secondary hue. Orange
(`#F97316` and its scale) carries every accent role; amber `#F59E0B` is a
supporting tint for article categories only; the IUCN scale is a functional,
non-brand palette for conservation status.

| Role | Token | Value | Use |
|---|---|---|---|
| Canvas | `paper` | `#FFF7ED` | Page background everywhere |
| Card | `surface` | `#FFFFFF` | Cards, bars, modals |
| Tinted panel | `surface-tint` | `#FFE8D9` | Quiet fills, chips, borders |
| Primary | `orange-500` | `#F97316` | Fills, icons, borders, large display text |
| Primary strong | `orange-600` | `#EA580C` | Hover fills, admin active nav |
| Primary text-safe | `orange-700` | `#C2410C` | The lightest orange allowed under white text |
| Ink | `ink` | `#431407` | Body and heading text, dark sections |
| Ink muted | `ink-muted` | `#9A3412` | Secondary text, captions |

**Contrast rule (normative, from `kiosk-theme/tokens.ts`).** White text sits on
`orange-700` or darker -never on `orange-500` or `orange-600`. Those two are
reserved for fills, icons, borders, and large display type. The approved
foreground/background pairs are enumerated in `TEXT_PAIRINGS` and each is
documented to meet WCAG AA (≥4.5:1).

**No dark mode.** There is no `dark:` variant anywhere in the codebase and no
`prefers-color-scheme` handling. The dark *sections* (`#431407` panels, the
admin sidebar, the footer) are a compositional device, not a theme.

**Known defects in the incumbent colour layer** (documented, not endorsed):

- `--color-accent-teal` and `--color-kiosk-accent-teal` both resolve to
  `#F97316`. They are orange. The names are leftovers from a previous green
  palette and now mislead every reader.
- Every shadow in the app is tinted `rgba(30,51,40,…)` -`#1E3328`, a dark
  green from the retired palette -on a warm orange canvas.
- `#4ADE80` (bright green) is hard-coded in four places.
- `--color-success: #2B7A4B` is the retired brand green, still correct as a
  semantic success colour.

## Typography

Two families, loaded via `next/font/google` in `src/app/layout.tsx`:

- **Playfair Display** -every heading, plus pull-quotes and scientific names in
  italic. Registered as both `--font-heading` and `--font-serif`; they are the
  same face. Weight 500 for display, 600–700 for smaller headings.
- **Plus Jakarta Sans** -all body, UI, labels, and data. Weights 400–800.

Public/admin type is **breakpoint-stepped** (`text-3xl md:text-4xl`). Kiosk type
is **viewport-fluid** (`text-[clamp(1.75rem,2.6vw,2.75rem)]`) so one layout
serves 32 to 55 inches without breakpoints. Both are valid for their surface;
the kiosk cannot use breakpoints because it has exactly one viewport that varies
only in physical size.

Recurring devices:

- **Eyebrow / kicker** -`.section-kicker` in `globals.css`: 12px, bold,
  uppercase, `tracking-[0.16em]`, orange. The kiosk variant uses
  `tracking-[0.2em]` inside a pill chip.
- **Scientific names** -always italic, Playfair, muted or orange.
- **Numerals** -`tabular-nums` on the kiosk clock so digits do not jitter.

Note: `@tailwindcss/typography` is installed and registered as a `@plugin`, but
the `prose` class is applied only inside the admin TipTap editor. CMS-authored
HTML on `/tentang` and `/kunjungi` renders unstyled.

## Layout

- **Containers.** `.page-container` = `min(1400px, calc(100% - 2rem))` with
  `margin-inline: auto`. `.content-narrow` = `min(720px, …)` for prose. Both
  carry their own gutter; adding `px-4` to a section that also uses them
  double-pads.
- **Section rhythm.** `py-20` (5rem) between public sections, `py-16` on
  informational pages, `py-8`–`py-12` inside the admin.
- **Breakpoints.** Default Tailwind. The public site steps at `sm` / `md` /
  `lg`; the admin barely steps at all; the kiosk uses none.
- **Grids.** Public lists go 1 → 2 → 3 columns. The homepage species section is
  a bento: a 2×2 cover plus four single cells on a 4-column, 280px-row grid. The
  kiosk Site Map is a tile grid using **container queries**
  (`.kiosk-tile-container`, `container-type: size`) that drop the tile subtitle
  under 100px of height and the icon under 72px -the one genuinely adaptive
  component in the system.
- **Kiosk frame.** `h-screen w-screen` flex column: `TopBar` → `main` with
  `min-h-0 flex-1` → `NavControls`. Only the middle scrolls, and only on the
  three screens listed in `SCROLLABLE_SCREENS`. `overflow-hidden` on the shell
  is what keeps the chrome fixed.
- **Admin frame.** Fixed sidebar (260px, collapsible to 72px) with the content
  area offset by a hard-coded `ml-[260px]` that does not follow the collapse and
  has no mobile breakpoint.

## Elevation & Depth

Soft, wide, low-opacity shadows -the system reads as paper stacked on paper,
not as floating glass. Hover lifts a card by `-translate-y-1` and deepens the
shadow.

| Step | Value | Use |
|---|---|---|
| Rest | `0 8px 30px rgba(30,51,40,0.04)` | Cards at rest |
| Hover | `0 12px 40px rgba(30,51,40,0.08)` | Card hover |
| Hero | `0 20px 60px rgba(30,51,40,0.10)` | Hero image frame |
| Modal | `0 20px 60px rgba(30,51,40,0.18)` | Kiosk dialogs |
| Footer bar | `0 -8px 30px rgba(30,51,40,0.06)` | Upward shadow on kiosk NavControls |
| Coloured glow | `0 4px 20px rgba(199,70,15,0.25)` | Primary kiosk buttons only |

Borders do structural work that shadows do not: `border-2 border-kiosk-orange-200`
separates the kiosk chrome from the canvas, and `border border-card-border`
(`#FFE8D9`) outlines every public card.

**Defect:** 24 distinct shadow values exist, all as arbitrary Tailwind values,
none tokenised. The six above are the intended vocabulary; the rest are drift.

## Shapes

A **golden-ratio radius scale** -0.618 / 1 / 1.618 / 2.618 rem -extended
pragmatically with 1.25, 1.5, and 2rem. Corners are generous; nothing in the
system is square. `rounded-full` is reserved for avatars, icon medallions,
status dots, and the kiosk navigation buttons.

Nesting rule, applied in the kiosk: an inner radius is the outer radius minus
its padding -`rounded-[calc(1.5rem-0.375rem)]` -so concentric corners stay
parallel. This is the most deliberate shape decision in the codebase and is
worth preserving.

**Defect:** the scale lives entirely in arbitrary values (`rounded-[1rem]`
appears 81 times, `rounded-[1.618rem]` 48 times) rather than as `--radius-*`
tokens in the `@theme` block, so it cannot be changed in one place and nothing
stops a new value being invented.

## Components

**Button.** Three observed shapes, none of them a component: solid primary
(`bg-kiosk-orange-700`, white text, `rounded-xl`), outline (white fill, orange
border-2 and text), and ghost/text with a chevron. The kiosk adds a pill button
with an icon medallion that translates on hover. There is no `Button`
component and no `cva` variants -every instance is hand-written.

**Card.** White fill, `border-card-border`, `rounded-2xl`, rest shadow, hover
border shifts to `orange/30`. Media cards use `aspect-[4/3]` (species) or
`aspect-[2/1]` (articles), image `object-cover` with a `group-hover:scale-105`
zoom, and a bottom gradient scrim under white text.

**Input.** One visual design, six near-identical hand-written variants:
`w-full`, `rounded-[1rem]`, `border-kiosk-orange-100`, `focus:ring-1` in
`orange-600`. The same string is repeated 33 times across the admin and public
forms.

**Badge.** Two kinds. IUCN status badges -a dark fill from the `iucn-*` scale
with white text, abbreviated to LC/NT/VU/EN/CR -implemented five separate times
with three different greens for "Least Concern". Category chips -amber text on
a 10% amber fill.

**Filter pill.** Selected = `bg-primary text-white`; unselected = white with a
border. Used identically in `/katalog` and `/edukasi`. No `aria-pressed`.

**Modal.** Two incompatible implementations: the kiosk uses Radix `Dialog`
(focus trap, escape, overlay); the admin hand-rolls `fixed inset-0` divs with
none of that, while `@radix-ui/react-dialog` is already a dependency.

**Kiosk chrome.** `TopBar` -brand lockup, centred partner logos, live clock,
language toggle; `border-b-2`, `py-2`, buttons floored at
`min-h-[clamp(48px,6vh,64px)]`. `NavControls` -back / home / forward, the same
height formula so the two bars stay visually equal at any viewport height.
Back and forward hide rather than disable when unavailable.

**Motion.** Screen transitions are `framer-motion` `AnimatePresence` crossfades,
upgraded to a shared-element morph (`layoutId`) when a Site Map tile expands.
Hover transitions are 300–500ms on `cubic-bezier(0.32,0.72,0,1)`. Presses use
`active:scale-[0.98]`.

## Do's and Don'ts

**Do**

- Compose classes with `cn()` from `src/lib/utils.ts` so conflicting utilities
  actually resolve. It exists and is currently imported by nothing.
- Define variants with `cva` -the dependency is installed.
- Put white text only on `orange-700` or darker. Check `TEXT_PAIRINGS` first.
- Let `.page-container` and `.content-narrow` own the horizontal gutter.
- Use `clamp()` for kiosk type and spacing; use breakpoints for public and admin.
- Keep every kiosk touch target at or above 64×64 px.
- Subtract padding from the parent radius when nesting rounded boxes.
- Hide a navigation control that has nowhere to go, rather than disabling it.

**Don't**

- Don't write a raw hex in a component. 56 exist today; every one of them is a
  defect, and the worst cluster is `/login`, which uses 21 and is still green.
- Don't reach for `teal` -the token is orange. Prefer the numbered
  `orange-*` scale over the misleading aliases.
- Don't invent a new radius or shadow value. Use the scale above.
- Don't re-declare the IUCN mapping. It already exists five times.
- Don't add `px-4` to a section whose child is `.page-container`.
- Don't hand-roll a dialog. Use Radix.
- Don't build a bento or fixed-row grid without checking the single-column case
  first -`auto-rows-[280px]` applies at every width.
- Don't use `h-screen` for the kiosk shell. `100vh` on an Android kiosk browser
  is the large viewport and pushes the footer below the fold; `h-dvh` is the fix.
