---
version: alpha
name: WXZ STUDIO Monochrome Grid System
description: Pure black, blue-accented editorial grid based on mowa.studio — oversized headings, rounded surfaces, two-column work wall and numbered service rows.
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
---

## Overview

WXZ STUDIO's landing page follows a monochrome studio grid: pure black stage, white type, one electric blue accent, and photography as the only color. The 12-slide credentials deck remains available at `./deck.html`.

## Colors

`ink` is the page background. `surface` and `surfaceRaised` build quiet cards and pills. `onInk` carries all primary text. `muted` is used for secondary copy, mono labels and captions. `primary` is reserved for active filters and the main CTA. `hairline` draws the 1px grid rows.

## Typography

`display` is large, tight and confident, used for section titles. `heading` is used for service and card titles. `body` stays compact and left-aligned. `mono` labels navigation, eyebrow text, tags, numbers and buttons. The hero wordmark `wxz` is live text in Raleway Bold (700), never an image file; it is composed from layered gradient-clipped text so the fill stays editable.

## Layout & Spacing

Desktop: full-width sections with `4vw` side padding, two-column work grid, three-column service rows. Mobile: single column, `20px` side padding, natural flow. No horizontal overflow at 390px.

## Shapes

`lg` on about and quick-start cards, `md` on photography plates, `pill` on buttons and tags, `sm` reserved for small utility corners. Hairlines replace heavy borders.

## Motion & Micro-interactions

Section reveals are subtle 14px rises. Filter and FAQ interactions are immediate. The hero uses a tall outer scroll region with a `position: sticky` inner layer: scroll progress drives a compositor-only `transform: scale()` on the wordmark (never `font-size`, so no reflow), while CSS variables shift the holographic gradient, hue rotation and refraction halo. Ambient shimmer is continuous; the scroll-linked flow is frame-throttled with `requestAnimationFrame`. Under `prefers-reduced-motion` the tall region collapses to one viewport, the scale stays at 1 and all ambient animation stops.

## Voice & Content Strategy

Chinese first; English is used only for structural labels (`PROJECTS`, `SERVICES`, `ABOUT US`, `FAQ`, `GET IN TOUCH!`). Case names stay factual. Testimonials and motion-video sections have been removed; the client wall is a scrolling, auto-looping brand strip.

## Components

- **Buttons** → `cta-primary`, `cta-ghost`
- **Cards** → `work-card`, `badge`

## Do's and Don'ts

- Do keep the background black and let images carry color.
- Do use blue only for active states and primary actions.
- Don't add gradients or glows to cards, sections or buttons — the holographic treatment is reserved exclusively for the hero wordmark.
- Don't hotlink assets; everything lives in `public/assets/` and fonts are self-hosted through `@fontsource`.
