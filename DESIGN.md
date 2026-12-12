---
version: alpha
name: WXZ STUDIO Monochrome Grid + Scroll-Fill Wordmark
description: Pure black, blue-accented editorial grid based on mowa.studio — oversized headings, rounded surfaces, two-column work wall and numbered service rows, with a hero wordmark that fills from hollow to solid on scroll.
colors:
  primary: "#1B32FF"
  ink: "#000000"
  surface: "#0F0F0F"
  surfaceRaised: "#1A1A1A"
  onInk: "#FFFFFF"
  muted: "#8B8B8B"
  hairline: "#262626"
typography:
  display:
    fontFamily: "Plus Jakarta Sans"
    fontWeight: 600
    fontSize: "96px"
    lineHeight: "0.9"
    letterSpacing: "-0.075em"
  heading:
    fontFamily: "Plus Jakarta Sans"
    fontWeight: 600
    fontSize: "36px"
    lineHeight: "1.12"
    letterSpacing: "-0.045em"
  body:
    fontFamily: "Plus Jakarta Sans"
    fontWeight: 400
    fontSize: "16px"
    lineHeight: "1.7"
    letterSpacing: "0px"
  mono:
    fontFamily: "JetBrains Mono"
    fontWeight: 500
    fontSize: "11px"
    lineHeight: "1.5"
    letterSpacing: "0.1em"
rounded:
  sm: "4px"
  md: "12px"
  lg: "18px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "24px"
  lg: "48px"
  xl: "96px"
components:
  cta-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.onInk}"
    typography: "{typography.mono}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  cta-ghost:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.onInk}"
    typography: "{typography.mono}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  work-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.onInk}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0px"
  badge:
    backgroundColor: "{colors.surfaceRaised}"
    textColor: "{colors.onInk}"
    typography: "{typography.mono}"
    rounded: "{rounded.pill}"
    padding: "7px 12px"
  meta-text:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.muted}"
    typography: "{typography.mono}"
    padding: "0px"
  divider:
    backgroundColor: "{colors.hairline}"
    height: "1px"
  hero-wordmark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.onInk}"
    rounded: "{rounded.sm}"
---

## Overview

WXZ STUDIO's landing page follows a monochrome studio grid: pure black stage, white type, one electric blue accent, and photography as the only color. Type is deliberately limited to three families — Plus Jakarta Sans for all UI and display text, JetBrains Mono for labels, Raleway Bold for the hero wordmark — with no default Inter. The 12-slide credentials deck remains available at `./deck.html`.

## Colors

`ink` is the page background. `surface` and `surfaceRaised` build quiet cards and pills. `onInk` carries all primary text. `muted` is used for secondary copy, mono labels and captions. `primary` is reserved for active filters and the main CTA. `hairline` draws the 1px grid rows.

The hero wordmark uses only two grid tokens: `ink` for the hollow glyph fill and `onInk` for its outline and solid state. There is no glow palette, no gradient and no colour sweep. The three CSS variables in `src/landing.css` — `--wm-fill: #000000`, `--wm-stroke: #FFFFFF`, `--wm-stroke-w: 2.6px` — are the single place to retune the mark; `--wm-fill-now` is the scroll-driven runtime value written by JS.

## Typography

`display` is large, tight and confident, used for section titles. `heading` is used for service and card titles. `body` uses the same Plus Jakarta Sans family as `display` at a compact size, staying left-aligned; no second general-purpose sans is loaded. `mono` labels navigation, eyebrow text, tags, numbers and buttons. The hero wordmark `wxz` is live SVG text in Raleway Bold (700), never an image file. Each letter is an independent `<text>` node — one node per glyph, never stacked copies; after `document.fonts.ready` the glyph advances are measured and the three letters are placed with an even positive gap (18u), so they never overlap and the group stays centred. Work cards are real brand photography from `public/assets/cases/`, local WebP files — no design-composite screenshots and no text-only captures.

## Layout & Spacing

Desktop: full-width sections with `4vw` side padding, two-column work grid, three-column service rows. Mobile: single column, `20px` side padding, natural flow. No horizontal overflow at 390px.

## Shapes

`md` on photography plates, `pill` on buttons and tags, `sm` reserved for small utility corners. Hairlines replace heavy borders. The About and Quick Start sections are open editorial blocks built from a single top hairline plus spacing — no card frames, no stat-card surfaces, no nested panels. The hero wordmark has **no container, plate, pill or rounded rectangle of any kind** — it sits directly on the black stage as three static outlined letters.

## Motion & Micro-interactions

Section reveals are subtle 14px rises. Filter and FAQ interactions are immediate. The hero uses a `190vh` outer scroll region with a `position: sticky` inner layer: scroll progress drives a compositor-only `transform: scale()` on the wordmark (never `font-size`, so no reflow), frame-throttled with `requestAnimationFrame`. The region is deliberately short — roughly one viewport of travel — so the reader reaches the work wall quickly.

The wordmark transitions **hollow → solid** as you scroll: JS writes a single greyscale value to `--wm-fill-now` (black → white), so the outline is painted by the same glyph node and can never double, swallow its own stroke, or shimmer from two antialiased copies overlapping. At rest it is hollow (black fill, white outline). There is no glow, no colour gradient, no dash animation, no travelling light band, no hover brightness boost and no elastic hover scale — nothing loops or cycles. Under `prefers-reduced-motion` the region collapses to one viewport, the scale stays at 1 and the fill stays black, so the mark remains hollow and fully still.

## Voice & Content Strategy

Chinese first; English is used only for structural labels (`PROJECTS`, `SERVICES`, `ABOUT US`, `FAQ`, `GET IN TOUCH!`). Case names stay factual. Testimonials and motion-video sections have been removed; the client wall is a scrolling, auto-looping brand strip.

## Components

- **Buttons** → `cta-primary`, `cta-ghost`
- **Cards** → `work-card`, `badge`
- **Hero** → `hero-wordmark` (hollow at rest, fills solid on scroll, container-free)

## Do's and Don'ts

- Do keep the background black and let images carry color.
- Do use blue only for active states and primary actions.
- Don't add gradients, glows, blurs or animated light to the hero wordmark — it is a hollow black fill with a plain white outline that only gains a solid fill on scroll.
- Don't put the wordmark in a plate, capsule, card or any rounded container.
- Don't nest cards or wrap sections in framed panels — use hairlines and spacing for hierarchy, especially in About and Quick Start.
- Don't stack copies of the word to fake a halo; letters must stay separate with a positive gap.
- Don't hotlink assets; everything lives in `public/assets/` and fonts are self-hosted through `@fontsource`.
