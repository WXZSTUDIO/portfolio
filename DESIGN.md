---
version: alpha
name: WXZ STUDIO Ambient System
description: Dark ambient editorial system for WXZ STUDIO — oversized typography, drifting light, motion-first storytelling.
colors:
  primary: "#5EEAD4"
  ink: "#08090B"
  surface: "#0E1116"
  surfaceRaised: "#151A22"
  onInk: "#F6F4EF"
  muted: "#A7ADB8"
  secondary: "#818CF8"
  copper: "#C26D3D"
  hairline: "rgba(246, 244, 239, 0.12)"
typography:
  display:
    fontFamily: "Plus Jakarta Sans"
    fontWeight: 800
    fontSize: "112px"
    lineHeight: "0.86"
    letterSpacing: "-0.075em"
  heading:
    fontFamily: "Plus Jakarta Sans"
    fontWeight: 700
    fontSize: "48px"
    lineHeight: "1.05"
    letterSpacing: "-0.045em"
  body:
    fontFamily: "Inter"
    fontWeight: 400
    fontSize: "16px"
    lineHeight: "1.75"
    letterSpacing: "0px"
  mono:
    fontFamily: "JetBrains Mono"
    fontWeight: 500
    fontSize: "11px"
    lineHeight: "1.5"
    letterSpacing: "0.14em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "16px"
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
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  cta-ghost:
    backgroundColor: "{colors.surfaceRaised}"
    textColor: "{colors.onInk}"
    typography: "{typography.mono}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  work-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.onInk}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0px"
  badge:
    backgroundColor: "{colors.surfaceRaised}"
    textColor: "{colors.primary}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "6px 10px"
  meta-text:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.muted}"
    typography: "{typography.mono}"
    padding: "0px"
  rule-copper:
    backgroundColor: "{colors.copper}"
    height: "3px"
  divider:
    backgroundColor: "{colors.hairline}"
    height: "1px"
---

## Overview

WXZ STUDIO's site is a motion-first editorial surface. The screen is a dark stage where oversized lowercase typography sits over slow-drifting light. Photography and video are the primary content; interface chrome stays minimal. The 12-slide credentials deck lives at `./deck.html` and reuses the same content source.

## Colors

`primary` is the warm mint accent used for active states, small caps labels and the main CTA. `ink` is the stage background. `surface` and `surfaceRaised` build quiet cards without white blocks. `onInk` and `muted` carry text. `copper` is reserved for rules and data callouts inherited from the deck.

## Typography

`display` is intentionally lowercase and tight: three stacked lines, each line losing contrast toward the bottom. `heading` is used for section statements. `body` stays compact and left-aligned. `mono` labels every eyebrow, folio, tag and button.

## Layout & Spacing

Desktop: full-bleed 12-column page with `xl` vertical rhythm between sections. Hero fills the viewport with no dead bands. Mobile: single column, `md` padding, natural flow, no scaled stage. Videos use 16:10 crop and stack into one column below 900px.

## Shapes

`md` for photography plates, `sm` for badges, `pill` for buttons. No soft frosted cards; edges are crisp and architectural.

## Motion & Micro-interactions

Ambient glows drift on `drift`. Section reveals and hover states use `fade`. All motion becomes instant under `prefers-reduced-motion`; videos pause their autoplay when reduced motion is requested.

## Voice & Content Strategy

Chinese first, English only for labels and short brand lines. No inflated promises, no repeated claims. Case names stay factual (KERASYS, VITALBEAUTIE, 新世界免税店, mooekiss). Partner quotes in the deck are explicitly marked as role examples.

## Components

- **Buttons** → `cta-primary`, `cta-ghost`
- **Cards** → `work-card`, `badge`

## Do's and Don'ts

- Do let photography and video occupy most of the viewport.
- Do keep the ambient light subtle and behind content.
- Don't add white card grids or heavy borders to the landing page.
- Don't hotlink assets; everything lives in `public/assets/`.
