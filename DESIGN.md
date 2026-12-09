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

`display` is large, tight and confident, used for the hero spaces and section titles. `heading` is used for service and card titles. `body` stays compact and left-aligned. `mono` labels navigation, eyebrow text, tags, numbers and buttons.

## Layout & Spacing

Desktop: full-width sections with `4vw` side padding, two-column work grid, three-column service rows. Mobile: single column, `20px` side padding, natural flow. No horizontal overflow at 390px.

## Shapes

`lg` on about and quick-start cards, `md` on photography plates, `pill` on buttons and tags, `sm` reserved for small utility corners. Hairlines replace heavy borders.

## Motion & Micro-interactions

Section reveals are subtle 14px rises. Filter and FAQ interactions are immediate. Motion video previews pause under `prefers-reduced-motion`; all transitions become instant.

## Voice & Content Strategy

Chinese first; German and English appear only as structural labels borrowed from the reference grid (`PROJEKTE`, `LEISTUNGEN`, `ÜBER UNS`, `FAQ`, `get in touch!`). Case names stay factual. Testimonials are explicitly marked as role examples.

## Components

- **Buttons** → `cta-primary`, `cta-ghost`
- **Cards** → `work-card`, `badge`

## Do's and Don'ts

- Do keep the background black and let images carry color.
- Do use blue only for active states and primary actions.
- Don't add gradients, glows or frosted glass to this system.
- Don't hotlink assets; everything lives in `public/assets/`.
