---
version: alpha
name: WXZ STUDIO Monochrome Grid + Neon Outline Wordmark
description: Pure black, blue-accented editorial grid based on mowa.studio — oversized headings, rounded surfaces, two-column work wall and numbered service rows, with a hollow neon-outline hero wordmark wrapped in a soft, foggy colour glow.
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
    fontFamily: "Inter"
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
    rounded: "{rounded.pill}"
---

## Overview

WXZ STUDIO's landing page follows a monochrome studio grid: pure black stage, white type, one electric blue accent, and photography as the only color. The 12-slide credentials deck remains available at `./deck.html`.

## Colors

`ink` is the page background. `surface` and `surfaceRaised` build quiet cards and pills. `onInk` carries all primary text. `muted` is used for secondary copy, mono labels and captions. `primary` is reserved for active filters and the main CTA. `hairline` draws the 1px grid rows.

The hero's glow palette is deliberately kept outside the grid tokens so it stays easy to retune in one place — CSS variables in `src/landing.css`: `--lg-violet: #A24BFF` (左端紫调), `--lg-cyan: #00D2FF` (青蓝), `--lg-amber: #FFB800` (暖金/琥珀), `--lg-emerald: #10B981` (荧光绿/翠绿), plus `--lg-lap: 5.2s` and `--lg-dash: 1200 800` (the dash period and the keyframe offset must stay in sync at 2000u). These stops form one horizontal `userSpaceOnUse` sweep across the whole word, not a repeating gradient.

## Typography

`display` is large, tight and confident, used for section titles. `heading` is used for service and card titles. `body` stays compact and left-aligned. `mono` labels navigation, eyebrow text, tags, numbers and buttons. The hero wordmark `wxz` is live SVG text in Raleway Bold (700), never an image file. Each letter is an independent `<text>` node; after `document.fonts.ready` the glyph advances are measured and the three letters are placed with an even positive gap (18u), so they never overlap and the group stays centred. Every layer uses `fill: none` — only the stroke is painted, so the letters are hollow and their interiors stay pure black.

## Layout & Spacing

Desktop: full-width sections with `4vw` side padding, two-column work grid, three-column service rows. Mobile: single column, `20px` side padding, natural flow. No horizontal overflow at 390px.

## Shapes

`lg` on about and quick-start cards, `md` on photography plates, `pill` on buttons and tags, `sm` reserved for small utility corners. Hairlines replace heavy borders. The hero wordmark has **no container, plate, pill or rounded rectangle of any kind** — it sits directly on the black stage with only its own glow.

## Motion & Micro-interactions

Section reveals are subtle 14px rises. Filter and FAQ interactions are immediate. The hero uses a tall outer scroll region with a `position: sticky` inner layer: scroll progress drives a compositor-only `transform: scale()` on the wordmark (never `font-size`, so no reflow), frame-throttled with `requestAnimationFrame`.

The wordmark is a **hollow neon outline with a foggy edge glow**. The reference is a thin dim contour on pure black wrapped in a wide, even, low-contrast colour haze — not a bright neon tube, not a hard travelling spotlight, and no glass fill, specular stripe or inset panel.

Five layers share the same glyph geometry and all paint only stroke: a wide fog (`blur(58px)`), a mid glow (`blur(20px)`), a tight glow (`blur(6px)`), a soft travelling brightness wave, and a deliberately dim 1.8u crisp outline drawn last. The `--lg-*` stops form a single horizontal `userSpaceOnUse` sweep (violet → cyan → amber → emerald across the word), so colour varies by position rather than repeating. There is no white-hot core, no short bright dash, no rim highlight and no rounded container.

Motion lives only in the wide wave: `stroke-dasharray: 1200 800` (period 2000u) with `stroke-dashoffset: 0 → -2000` over `--lg-lap: 5.2s`, so one lap equals exactly one dash period and the loop is seamless. The wave is wide, heavily blurred and low opacity, so it reads as a gentle brightness drift along the contour, not a beam. The three letters are staggered by 1/3 of a lap. Hover raises `--lg-boost` (brightness) and speeds the wave via `Animation.playbackRate = 1.7` — not `animation-duration`, so there is no phase jump — while a spring `cubic-bezier(.34, 1.56, .64, 1)` gives a soft elastic scale. Hover and scroll scales live on separate nested nodes so the transforms never overwrite each other. Under `prefers-reduced-motion` the tall region collapses to one viewport, the scale stays at 1, the dash animation is removed and the mark stays a still, evenly lit outline.

## Voice & Content Strategy

Chinese first; English is used only for structural labels (`PROJECTS`, `SERVICES`, `ABOUT US`, `FAQ`, `GET IN TOUCH!`). Case names stay factual. Testimonials and motion-video sections have been removed; the client wall is a scrolling, auto-looping brand strip.

## Components

- **Buttons** → `cta-primary`, `cta-ghost`
- **Cards** → `work-card`, `badge`
- **Hero** → `hero-wordmark` (hollow SVG outline + foggy `--lg-*` colour sweep, container-free)

## Do's and Don'ts

- Do keep the background black and let images carry color.
- Do use blue only for active states and primary actions.
- Don't add gradients or glows to cards, sections or buttons — the edge glow is reserved exclusively for the hero wordmark.
- Don't put the wordmark in a plate, capsule, card or any rounded container. No glass fill, no specular stripe, no white-hot beam core.
- Don't stack copies of the word to fake a halo. All glow comes from SVG stroke on the shared glyph contours; letters must stay separate with a positive gap.
- Don't hotlink assets; everything lives in `public/assets/` and fonts are self-hosted through `@fontsource`.
