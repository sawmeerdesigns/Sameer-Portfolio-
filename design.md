---
name: Sameer's Design System
version: 1.0.0
updated: 2026-10-07
description: Token-driven, dual-mode design system. Antique-gold brand on a warm neutral base, Manrope type, with a separate AI interaction layer.
source: Figma file "Design-System" (rzif2bnHjKWQzRlVlqcfVF)
colors:
  primary: { light: "#e4b64e", dark: "#e4b64e", token: "Action/Primary" }
  primary-hover: { light: "#c9a24b", dark: "#c9a24b", token: "Action/Primary/Hover" }
  primary-pressed: { light: "#b68f39", dark: "#b68f39", token: "Action/Primary/Pressed" }
  on-primary: { light: "#121110", dark: "#121110", token: "Text/Button/Primary" }
  background: { light: "#faf9f7", dark: "#121110", token: "Surface/Primary" }
  surface: { light: "#f5f3ef", dark: "#1e1b19", token: "Surface/Secondary" }
  surface-raised: { light: "#ffffff", dark: "#1e1b19", token: "Surface/Raised" }
  surface-tertiary: { light: "#ece9e3", dark: "#35312d", token: "Surface/Tertiary" }
  text: { light: "#1e1b19", dark: "#faf9f7", token: "Text/Primary" }
  text-secondary: { light: "#514b44", dark: "#ded9d0", token: "Text/Secondary" }
  text-tertiary: { light: "#756e66", dark: "#c7c0b5", token: "Text/Tertiary" }
  text-brand: { light: "#765a1b", dark: "#c9a24b", token: "Text/Brand" }
  link: { light: "#765a1b", dark: "#e4b64e", token: "Text/Link" }
  border-subtle: { light: "#ece9e3", dark: "#35312d", token: "Border/Subtle" }
  border: { light: "#ded9d0", dark: "#514b44", token: "Border/Default" }
  border-strong: { light: "#756e66", dark: "#756e66", token: "Border/Strong" }
  focus: { light: "#9a7628", dark: "#c9a24b", token: "Border/Focus" }
  success: { light: "#286443", dark: "#91ceaa", token: "Text/Success" }
  warning: { light: "#98561c", dark: "#ffc396", token: "Text/Warning" }
  error: { light: "#91302c", dark: "#e47a73", token: "Text/Destructive" }
  info: { light: "#285f74", dark: "#8fc5d5", token: "Text/Info" }
  ai: { light: "#574e91", dark: "#bfb5e7", token: "AI/Text" }
typography:
  title-1: { fontFamily: "Manrope", fontWeight: 800, fontSize: 40px, lineHeight: 50px, letterSpacing: "-0.02%" }
  title-2: { fontFamily: "Manrope", fontWeight: 700, fontSize: 32px, lineHeight: 40px, letterSpacing: "-0.02%" }
  title-3: { fontFamily: "Manrope", fontWeight: 700, fontSize: 28px, lineHeight: 36px, letterSpacing: "-0.02%" }
  heading-1: { fontFamily: "Manrope", fontWeight: 600, fontSize: 24px, lineHeight: 32px, letterSpacing: "-0.01%" }
  heading-2: { fontFamily: "Manrope", fontWeight: 600, fontSize: 20px, lineHeight: 28px, letterSpacing: "-0.01%" }
  heading-3: { fontFamily: "Manrope", fontWeight: 600, fontSize: 18px, lineHeight: 26px, letterSpacing: "-0.01%" }
  heading-4: { fontFamily: "Manrope", fontWeight: 600, fontSize: 16px, lineHeight: 24px, letterSpacing: "-0.01%" }
  body-1: { fontFamily: "Manrope", fontWeight: 400, fontSize: 16px, lineHeight: 24px, letterSpacing: "0" }
  body-2: { fontFamily: "Manrope", fontWeight: 400, fontSize: 14px, lineHeight: 21px, letterSpacing: "0" }
  body-3: { fontFamily: "Manrope", fontWeight: 400, fontSize: 13px, lineHeight: 20px, letterSpacing: "0" }
  label-1: { fontFamily: "Manrope", fontWeight: 500, fontSize: 14px, lineHeight: 20px, letterSpacing: "0" }
  label-2: { fontFamily: "Manrope", fontWeight: 500, fontSize: 12px, lineHeight: 16px, letterSpacing: "0" }
  label-3: { fontFamily: "Manrope", fontWeight: 500, fontSize: 11px, lineHeight: 14px, letterSpacing: "0" }
  caption-1-medium: { fontFamily: "Manrope", fontWeight: 500, fontSize: 10px, lineHeight: 16px, letterSpacing: "0" }
  caption-1-semibold: { fontFamily: "Manrope", fontWeight: 600, fontSize: 10px, lineHeight: 16px, letterSpacing: "0" }
  caption-2-medium: { fontFamily: "Manrope", fontWeight: 500, fontSize: 8px, lineHeight: 13px, letterSpacing: "0" }
  caption-2-semibold: { fontFamily: "Manrope", fontWeight: 600, fontSize: 8px, lineHeight: 13px, letterSpacing: "0" }
  code-1: { fontFamily: "Roboto Mono", fontWeight: 400, fontSize: 14px, lineHeight: 21px, letterSpacing: "0" }
  code-2: { fontFamily: "Roboto Mono", fontWeight: 400, fontSize: 12px, lineHeight: 18px, letterSpacing: "0" }
rounded:
  none: 0px
  small: 6px
  default: 8px
  large: 12px
  full: 9999px
spacing:
  none: 0px
  xs: 2px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  xl-plus: 20px
  2xl: 24px
  3xl: 32px
  4xl: 48px
  5xl: 64px
  6xl: 80px
  7xl: 96px
  8xl: 128px
---

# Sameer's Design System

An antique-gold brand on a warm neutral base, Light and Dark throughout, driven end to end by Figma variables. Built and stress-tested against the screens of a CRM, with a dedicated AI interaction layer for an in-product assistant.

Use this file as the single source of truth when designing or generating UI in this system. Never invent colours, sizes or radii: every value below maps to a token in the Figma library.

## Principles

- **Token-driven.** Components bind to semantic Mapped and Responsive tokens only, never raw primitives. One change flows everywhere, in both modes.
- **Dual mode.** Every surface, text and icon resolves for Light and Dark. Contrast is verified, not assumed: text ≥ 4.5:1, non-text ≥ 3:1.
- **Warm and restrained.** Gold is used with intent. Follow 60/30/10: ~60% warm neutral surfaces, ~30% supporting neutrals and text, ~10% gold for actions, focus and selection.
- **One source of truth.** Each pattern lives in exactly one component and is nested elsewhere. No duplicate architectures, no drift.

## Token architecture

```
Brand (primitives, 243)  →  Alias (roles, 118)  →  Mapped (semantic, Dark | Light, 125)  →  Component
                                                   Responsive (Desktop | Tablet | Phone, 37) ↗
```

- **Brand** — raw ramps, alpha, sizes, spacing, radius, type families/weights, motion. No UI meaning. Hidden from component pickers.
- **Alias** — names each ramp by role: Brand, Neutral, Gold, Success, Warning, Destructive, Info, AI/Violet, AI/Magenta, AI/Teal.
- **Mapped** — what components bind to. Groups: Surface, Text, Icon, Border, Action, Focus, Status, Data, AI. State lives in the name (`Action/Primary/Hover`).
- **Responsive** — heading scale, section spacing ("Jumpers"), grid and container per breakpoint.

Example: `Color/Brand/400` → `Brand/400` → `Action/Primary` → Button (Brand, Filled).

## Colour

### Primitive ramps

| Ramp | Role | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Brand | Brand | `#fff8e7` | `#fbf6e9` | `#f8e0a0` | `#f1cc70` | `#e4b64e` | `#c9a24b` | `#b68f39` | `#9a7628` | `#765a1b` | `#57400f` | `#3b2a08` |
| Gold | Gold | `#f8f5ee` | `#f2eee4` | `#e6dfd1` | `#d8ceba` | `#bfb39d` | `#8c7a5b` | `#756549` | `#4d4232` | `#302a20` | `#211d17` | `#171410` |
| Neutral | Neutral | `#faf9f7` | `#f5f3ef` | `#ece9e3` | `#ded9d0` | `#c7c0b5` | `#aaa195` | `#756e66` | `#514b44` | `#35312d` | `#1e1b19` | `#121110` |
| Green | Success | `#eff8f2` | `#ddf2e4` | `#bce4ca` | `#91ceaa` | `#68b889` | `#3f9666` | `#327b53` | `#286443` | `#205036` | `#10281c` | `#0b1c13` |
| Amber | Warning | `#fff6ef` | `#ffebdd` | `#ffdac0` | `#ffc396` | `#ffa85f` | `#e58736` | `#bd6d26` | `#98561c` | `#754216` | `#361f0b` | `#251505` |
| Red | Destructive | `#fff1ef` | `#fde0dc` | `#f8c4be` | `#f0a09a` | `#e47a73` | `#c94b43` | `#ae3b35` | `#91302c` | `#732723` | `#381512` | `#2a0e0c` |
| Blue | Info | `#eff7fa` | `#dceef4` | `#bbdde8` | `#8fc5d5` | `#63abc1` | `#3d8ea8` | `#32758d` | `#285f74` | `#204c5d` | `#102a35` | `#0a1d25` |
| Violet | AI/Violet | `#f6f4fd` | `#ede9fa` | `#d8d0f1` | `#bfb5e7` | `#a498db` | `#887cc9` | `#6d63b0` | `#574e91` | `#423b70` | `#2e2950` | `#1e1a34` |
| Magenta | AI/Magenta | `#fcf2f8` | `#f9e6f1` | `#f4d0e6` | `#e9b0d3` | `#da8ebe` | `#c56fa7` | `#ab538d` | `#8d4174` | `#6e315a` | `#4f2340` | `#35172b` |
| Teal | AI/Teal | `#ebf8f5` | `#d7f0ec` | `#bdefe7` | `#89dbcf` | `#45c3b5` | `#00a99b` | `#008c80` | `#007369` | `#005b53` | `#00443e` | `#00302c` |

- **Brand** — Antique gold. Primary actions, active states, highlights, brand identity.
- **Gold** — Warm grey. Cards, KPI backgrounds, badges, supporting grouping where a neutral with warmth is wanted.
- **Neutral** — The UI workhorse. Deliberately independent of the gold brand so the interface does not saturate with CTA colour.
- **Green** — Success.
- **Amber** — Warning, amber-orange at hue 62. Moved off the brand gold: the old Yellow ramp shared four byte-identical steps with Brand, so warnings read as brand emphasis.
- **Red** — Destructive and error.
- **Blue** — Information.
- **Violet** — AI accent, gradient start. Hue 300. Peak chroma held at 46 so the AI treatment stays restrained rather than neon. Used only through the AI tokens.
- **Magenta** — AI accent, gradient midpoint. Hue 340. Peak chroma 46.
- **Teal** — AI accent, gradient end. Hue 185. Peak chroma 46.

Alpha (for scrims and backdrops): Black and White at 5, 10, 20, 40, 60, 80%. `Color/Neutral/0` = `#ffffff`.

### Semantic (Mapped) tokens

Always use these in UI. Values shown as Dark / Light.

#### Surface

Backgrounds for pages, panels, cards and interactive surfaces, with Hover, Pressed and Selected states.

| Token | Dark | Light | Notes |
|---|---|---|---|
| `Surface/Primary` | `#121110` (Neutral/950) | `#faf9f7` (Neutral/50) |  |
| `Surface/Primary/Hover` | `#1e1b19` (Neutral/900) | `#f5f3ef` (Neutral/100) |  |
| `Surface/Primary/Pressed` | `#35312d` (Neutral/800) | `#ece9e3` (Neutral/200) |  |
| `Surface/Primary/Selected` | `#3b2a08` (Brand/950) | `#fff8e7` (Brand/50) |  |
| `Surface/Secondary` | `#1e1b19` (Neutral/900) | `#f5f3ef` (Neutral/100) |  |
| `Surface/Secondary/Hover` | `#35312d` (Neutral/800) | `#ece9e3` (Neutral/200) |  |
| `Surface/Secondary/Pressed` | `#514b44` (Neutral/700) | `#ded9d0` (Neutral/300) |  |
| `Surface/Secondary/Selected` | `#57400f` (Brand/900) | `#fbf6e9` (Brand/100) |  |
| `Surface/Tertiary` | `#35312d` (Neutral/800) | `#ece9e3` (Neutral/200) |  |
| `Surface/Tertiary/Hover` | `#514b44` (Neutral/700) | `#ded9d0` (Neutral/300) |  |
| `Surface/Tertiary/Pressed` | `#756e66` (Neutral/600) | `#c7c0b5` (Neutral/400) |  |
| `Surface/Raised` | `#1e1b19` (Neutral/900) | `#ffffff` (Neutral/0) | Cards and panels. Dark carries this by lightness (dE2000 4.6); light cannot (1.12) and needs an elevation shadow to read. That asymmetry is deliberate. |
| `Surface/Raised/Hover` | `#35312d` (Neutral/800) | `#faf9f7` (Neutral/50) |  |
| `Surface/Raised/Pressed` | `#514b44` (Neutral/700) | `#f5f3ef` (Neutral/100) |  |
| `Surface/Raised/Selected` | `#57400f` (Brand/900) | `#fff8e7` (Brand/50) |  |
| `Surface/Icon` | `#211d17` (Gold/900) | `#f2eee4` (Gold/100) |  |
| `Surface/Icon/Hover` | `#302a20` (Gold/800) | `#e6dfd1` (Gold/200) |  |
| `Surface/Icon/Pressed` | `#4d4232` (Gold/700) | `#d8ceba` (Gold/300) |  |
| `Surface/Icon/Selected` | `#57400f` (Brand/900) | `#fbf6e9` (Brand/100) |  |
| `Surface/Icon/Disabled` | `#1e1b19` (Neutral/900) | `#f5f3ef` (Neutral/100) |  |
| `Surface/Disabled` | `#35312d` (Neutral/800) | `#ece9e3` (Neutral/200) |  |
| `Surface/Inverse` | `#faf9f7` (Neutral/50) | `#121110` (Neutral/950) |  |
| `Surface/Backdrop` | `#00000066` (Alpha/Black/40) | `#00000033` (Alpha/Black/20) |  |
| `Surface/Scrim` | `#00000099` (Alpha/Black/60) | `#00000066` (Alpha/Black/40) |  |

#### Text

Foreground text. Status text, button labels and links included.

| Token | Dark | Light | Notes |
|---|---|---|---|
| `Text/Primary` | `#faf9f7` (Neutral/50) | `#1e1b19` (Neutral/900) |  |
| `Text/Secondary` | `#ded9d0` (Neutral/300) | `#514b44` (Neutral/700) | Light moved Neutral/600 to Neutral/700 so Text/Tertiary can take 600 without the two collapsing. |
| `Text/Tertiary` | `#c7c0b5` (Neutral/400) | `#756e66` (Neutral/600) | Light moved Neutral/500 to Neutral/600: failed AA on every light surface, now 4.78:1 on Surface/Primary. Documented exception: 4.15:1 on Surface/Tertiary, so avoid tertiary text on that surface. |
| `Text/Disabled` | `#756e66` (Neutral/600) | `#c7c0b5` (Neutral/400) | 2.1:1 light / 3.2:1 dark. Exempt under WCAG but deliberately kept readable: disabled should read as present but inactive, not absent. |
| `Text/Inverse` | `#121110` (Neutral/950) | `#faf9f7` (Neutral/50) |  |
| `Text/Brand` | `#c9a24b` (Brand/500) | `#765a1b` (Brand/800) |  |
| `Text/Link` | `#e4b64e` (Brand/400) | `#765a1b` (Brand/800) | Light moved Brand/700 to Brand/800: 3.99:1 failed AA, now 6.14:1. |
| `Text/Destructive` | `#e47a73` (Destructive/400) | `#91302c` (Destructive/700) |  |
| `Text/Success` | `#91ceaa` (Success/300) | `#286443` (Success/700) |  |
| `Text/Warning` | `#ffc396` (Warning/300) | `#98561c` (Warning/700) |  |
| `Text/Info` | `#8fc5d5` (Info/300) | `#285f74` (Info/700) |  |
| `Text/Button/Primary` | `#121110` (Neutral/950) | `#121110` (Neutral/950) |  |
| `Text/Button/Neutral` | `#121110` (Neutral/950) | `#faf9f7` (Neutral/50) |  |
| `Text/Button/Destructive` | `#ffffff` (Neutral/0) | `#ffffff` (Neutral/0) |  |

#### Icon

Icon fills. Matches the text roles, plus on-colour icons for buttons and AI.

| Token | Dark | Light | Notes |
|---|---|---|---|
| `Icon/Primary` | `#f5f3ef` (Neutral/100) | `#35312d` (Neutral/800) |  |
| `Icon/Secondary` | `#ded9d0` (Neutral/300) | `#756e66` (Neutral/600) |  |
| `Icon/Tertiary` | `#c7c0b5` (Neutral/400) | `#756e66` (Neutral/600) | Light moved Neutral/500 to Neutral/600: 2.42:1 failed 3:1. |
| `Icon/Placeholder` | `#c7c0b5` (Neutral/400) | `#756e66` (Neutral/600) | Resolves to the same rung as Text/Tertiary by design. A placeholder is real text and must clear AA. Kept separate so the two can diverge later without a migration. |
| `Icon/Disabled` | `#756e66` (Neutral/600) | `#c7c0b5` (Neutral/400) |  |
| `Icon/Inverse` | `#121110` (Neutral/950) | `#faf9f7` (Neutral/50) |  |
| `Icon/Brand` | `#c9a24b` (Brand/500) | `#9a7628` (Brand/700) | Light moved Brand/600 to Brand/700: 2.86:1 failed 3:1, now 3.99:1. |
| `Icon/Destructive` | `#e47a73` (Destructive/400) | `#ae3b35` (Destructive/600) |  |
| `Icon/Success` | `#68b889` (Success/400) | `#327b53` (Success/600) |  |
| `Icon/Warning` | `#ffa85f` (Warning/400) | `#bd6d26` (Warning/600) |  |
| `Icon/Info` | `#63abc1` (Info/400) | `#32758d` (Info/600) |  |
| `Icon/On-Destructive` | `#2a0e0c` (Destructive/950) | `#fff1ef` (Destructive/50) |  |
| `Icon/On-AI` | `#131215` (Neutral/975) | `#ffffff` (Neutral/White) |  |
| `Icon/Button/Primary` | `#121110` (Neutral/950) | `#121110` (Neutral/950) | Icon on a Brand Filled button. Matches Text/Button/Primary. The old Icon/Inverse binding was near white on gold, about 1.6:1. |
| `Icon/Button/Neutral` | `#121110` (Neutral/950) | `#faf9f7` (Neutral/50) | Icon on a Neutral Filled button. Matches Text/Button/Neutral. |
| `Icon/Button/Destructive` | `#ffffff` (Neutral/0) | `#ffffff` (Neutral/0) | Icon on a Destructive button. Matches Text/Button/Destructive. |

#### Border

Dividers, outlines, focus and status strokes.

| Token | Dark | Light | Notes |
|---|---|---|---|
| `Border/Subtle` | `#35312d` (Neutral/800) | `#ece9e3` (Neutral/200) |  |
| `Border/Default` | `#514b44` (Neutral/700) | `#ded9d0` (Neutral/300) | Dividers and card outlines. Below 3:1 by design, decorative under WCAG 1.4.11. Use Border/Strong for any boundary that is the sole indicator of a control. |
| `Border/Strong` | `#756e66` (Neutral/600) | `#756e66` (Neutral/600) | The token for any boundary that is the sole indicator of a control. Light moved Neutral/400 to Neutral/600: 4.78:1. |
| `Border/Focus` | `#c9a24b` (Brand/500) | `#9a7628` (Brand/700) | Focus ring. Light moved Brand/500 to Brand/700: 2.28:1 failed WCAG 1.4.11, now 3.99:1. |
| `Border/Selected` | `#e4b64e` (Brand/400) | `#c9a24b` (Brand/500) |  |
| `Border/Disabled` | `#35312d` (Neutral/800) | `#ece9e3` (Neutral/200) |  |
| `Border/Inverse` | `#ded9d0` (Neutral/300) | `#514b44` (Neutral/700) |  |
| `Border/Destructive` | `#c94b43` (Destructive/500) | `#e47a73` (Destructive/400) |  |
| `Border/Success` | `#3f9666` (Success/500) | `#68b889` (Success/400) |  |
| `Border/Warning` | `#e58736` (Warning/500) | `#ffa85f` (Warning/400) |  |
| `Border/Info` | `#3d8ea8` (Info/500) | `#63abc1` (Info/400) |  |

#### Action

Fills for buttons and other controls, one set per tone with every interaction state.

| Token | Dark | Light | Notes |
|---|---|---|---|
| `Action/Primary` | `#e4b64e` (Brand/400) | `#e4b64e` (Brand/400) | Primary CTA. Same step in both modes so the brand button is identical in light and dark. Label 9.97:1. |
| `Action/Primary/Hover` | `#c9a24b` (Brand/500) | `#c9a24b` (Brand/500) | Darkens one step on hover in both modes. Label 7.86:1. |
| `Action/Primary/Pressed` | `#b68f39` (Brand/600) | `#b68f39` (Brand/600) | Darkens again on press. Label 6.27:1; the old Brand/800 pressed step failed at 2.92:1. |
| `Action/Primary/Focused` | `#e4b64e` (Brand/400) | `#e4b64e` (Brand/400) | Matches the resting button; the focus ring carries the state. |
| `Action/Primary/Selected` | `#c9a24b` (Brand/500) | `#c9a24b` (Brand/500) |  |
| `Action/Primary/Disabled` | `#514b44` (Neutral/700) | `#ded9d0` (Neutral/300) |  |
| `Action/Neutral` | `#faf9f7` (Neutral/50) | `#1e1b19` (Neutral/900) |  |
| `Action/Neutral/Hover` | `#ffffff` (Neutral/0) | `#35312d` (Neutral/800) |  |
| `Action/Neutral/Pressed` | `#ece9e3` (Neutral/200) | `#514b44` (Neutral/700) |  |
| `Action/Neutral/Focused` | `#faf9f7` (Neutral/50) | `#1e1b19` (Neutral/900) |  |
| `Action/Neutral/Selected` | `#f5f3ef` (Neutral/100) | `#35312d` (Neutral/800) |  |
| `Action/Neutral/Disabled` | `#514b44` (Neutral/700) | `#ded9d0` (Neutral/300) |  |
| `Action/Destructive` | `#c94b43` (Destructive/500) | `#ae3b35` (Destructive/600) |  |
| `Action/Destructive/Hover` | `#ae3b35` (Destructive/600) | `#91302c` (Destructive/700) | Dark moved Destructive/400 to /600: white label was 2.86:1, now 6.04:1. |
| `Action/Destructive/Pressed` | `#91302c` (Destructive/700) | `#732723` (Destructive/800) | Dark 7.89:1. |
| `Action/Destructive/Focused` | `#c94b43` (Destructive/500) | `#ae3b35` (Destructive/600) |  |
| `Action/Destructive/Selected` | `#e47a73` (Destructive/400) | `#91302c` (Destructive/700) |  |
| `Action/Destructive/Disabled` | `#514b44` (Neutral/700) | `#ded9d0` (Neutral/300) |  |
| `Action/Inverse` | `#faf9f7` (Neutral/50) | `#121110` (Neutral/950) |  |

#### Focus

Focus rings.

| Token | Dark | Light | Notes |
|---|---|---|---|
| `Focus/Default` | `#c9a24b` (Brand/500) | `#9a7628` (Brand/700) | Mirrors Border/Focus. |
| `Focus/Inverse` | `#121110` (Neutral/950) | `#faf9f7` (Neutral/50) |  |
| `Focus/Destructive` | `#e47a73` (Destructive/400) | `#c94b43` (Destructive/500) |  |

#### Status

Surface, text, icon and border for Success, Error, Warning and Info.

| Token | Dark | Light | Notes |
|---|---|---|---|
| `Status/Success/Surface` | `#10281c` (Success/900) | `#eff8f2` (Success/50) |  |
| `Status/Success/Text` | `#91ceaa` (Success/300) | `#286443` (Success/700) |  |
| `Status/Success/Icon` | `#68b889` (Success/400) | `#327b53` (Success/600) |  |
| `Status/Success/Border` | `#205036` (Success/800) | `#bce4ca` (Success/200) |  |
| `Status/Error/Surface` | `#381512` (Destructive/900) | `#fff1ef` (Destructive/50) |  |
| `Status/Error/Text` | `#e47a73` (Destructive/400) | `#91302c` (Destructive/700) |  |
| `Status/Error/Icon` | `#e47a73` (Destructive/400) | `#ae3b35` (Destructive/600) |  |
| `Status/Error/Border` | `#732723` (Destructive/800) | `#f8c4be` (Destructive/200) |  |
| `Status/Warning/Surface` | `#361f0b` (Warning/900) | `#fff6ef` (Warning/50) |  |
| `Status/Warning/Text` | `#ffc396` (Warning/300) | `#98561c` (Warning/700) |  |
| `Status/Warning/Icon` | `#ffa85f` (Warning/400) | `#bd6d26` (Warning/600) |  |
| `Status/Warning/Border` | `#754216` (Warning/800) | `#ffdac0` (Warning/200) |  |
| `Status/Info/Surface` | `#102a35` (Info/900) | `#eff7fa` (Info/50) |  |
| `Status/Info/Text` | `#8fc5d5` (Info/300) | `#285f74` (Info/700) |  |
| `Status/Info/Icon` | `#63abc1` (Info/400) | `#32758d` (Info/600) |  |
| `Status/Info/Border` | `#204c5d` (Info/800) | `#bbdde8` (Info/200) |  |

#### Data

Categorical and signed series colours for charts.

| Token | Dark | Light | Notes |
|---|---|---|---|
| `Data/Categorical/1` | `#e4b64e` (Brand/400) | `#c9a24b` (Brand/500) |  |
| `Data/Categorical/2` | `#63abc1` (Info/400) | `#3d8ea8` (Info/500) |  |
| `Data/Categorical/3` | `#68b889` (Success/400) | `#3f9666` (Success/500) |  |
| `Data/Categorical/4` | `#ffa85f` (Warning/400) | `#e58736` (Warning/500) |  |
| `Data/Categorical/5` | `#e47a73` (Destructive/400) | `#c94b43` (Destructive/500) |  |
| `Data/Categorical/6` | `#bfb39d` (Gold/400) | `#8c7a5b` (Gold/500) |  |
| `Data/Categorical/7` | `#f1cc70` (Brand/300) | `#9a7628` (Brand/700) |  |
| `Data/Categorical/8` | `#8fc5d5` (Info/300) | `#285f74` (Info/700) |  |
| `Data/Positive` | `#68b889` (Success/400) | `#3f9666` (Success/500) |  |
| `Data/Negative` | `#e47a73` (Destructive/400) | `#c94b43` (Destructive/500) |  |
| `Data/Neutral` | `#c7c0b5` (Neutral/400) | `#aaa195` (Neutral/500) |  |
| `Data/Emphasis` | `#e4b64e` (Brand/400) | `#b68f39` (Brand/600) |  |

#### AI

The AI accent: gradient stops plus flat fallbacks.

| Token | Dark | Light | Notes |
|---|---|---|---|
| `AI/Accent/Start` | `#a498db` (AI/Violet/400) | `#6d63b0` (AI/Violet/600) | AI gradient accent, violet stop. Marks, strokes, sparkle. 4.91:1 light, 7.27:1 dark against the page. |
| `AI/Accent/Mid` | `#da8ebe` (AI/Magenta/400) | `#ab538d` (AI/Magenta/600) | AI gradient accent, magenta stop. |
| `AI/Accent/End` | `#45c3b5` (AI/Teal/400) | `#008c80` (AI/Teal/600) | AI gradient accent, teal stop. |
| `AI/Surface` | `#1e1a34` (AI/Violet/950) | `#f6f4fd` (AI/Violet/50) | A flat, single-tone AI surface for contexts that do not need the full gradient: a subtle background chip, a resting AI-tinted panel. |
| `AI/Surface/Start` | `#1e1a34` (AI/Violet/950) | `#f6f4fd` (AI/Violet/50) | AI gradient surface, violet stop. Text/Primary reads over 15:1 across the ramp. |
| `AI/Surface/Mid` | `#35172b` (AI/Magenta/950) | `#fcf2f8` (AI/Magenta/50) | AI gradient surface, magenta stop. |
| `AI/Surface/End` | `#00302c` (AI/Teal/950) | `#ebf8f5` (AI/Teal/50) | AI gradient surface, teal stop. |
| `AI/Text` | `#bfb5e7` (AI/Violet/300) | `#574e91` (AI/Violet/700) | Flat AI fallback for text where a gradient cannot apply. 6.87:1 light, 9.86:1 dark. |
| `AI/Icon` | `#a498db` (AI/Violet/400) | `#6d63b0` (AI/Violet/600) | Flat AI fallback for icons. |
| `AI/Border` | `#a498db` (AI/Violet/400) | `#6d63b0` (AI/Violet/600) | Flat AI fallback for strokes and focus rings where a gradient cannot apply. |

### Colour rules

- Gold (`Action/Primary`) is for the primary action, focus rings and selection. Never for large surfaces or body text.
- Warning uses the Amber ramp, not gold. Warnings must never read as brand emphasis.
- Status colour always comes with an icon or label; never colour alone.
- `Border/Default` is decorative (below 3:1). Use `Border/Strong` when a border is the only indicator of a control.
- Avoid `Text/Tertiary` on `Surface/Tertiary` in Light mode (4.15:1).
- `Surface/Raised` in Light mode needs an elevation shadow to separate from the page; in Dark it separates by lightness.
- The AI gradient is reserved for the moment of generation (Generate button, Streaming, Thinking). Everywhere else use flat `AI/Text`, `AI/Icon`, `AI/Border`, `AI/Surface`.

## Typography

- **Primary:** Manrope (Regular 400, Medium 500, SemiBold 600, Bold 700, ExtraBold 800) — all interface text.
- **Secondary:** Roboto Mono (Regular 400) — code, SQL, technical values.
- Every style binds family, weight, size and line height to variables.

| Style | Font | Weight | Size / Line height | Tracking | Use |
|---|---|---|---|---|---|
| `Title/Title-1/ExtraBold` | Manrope | 800 | 40 / 50 | -0.02% | Page and hero titles |
| `Title/Title-2/Bold` | Manrope | 700 | 32 / 40 | -0.02% | Page and hero titles |
| `Title/Title-3/Bold` | Manrope | 700 | 28 / 36 | -0.02% | Page and hero titles |
| `Heading/Heading-1/Semibold` | Manrope | 600 | 24 / 32 | -0.01% | Section and card headings |
| `Heading/Heading-2/Semibold` | Manrope | 600 | 20 / 28 | -0.01% | Section and card headings |
| `Heading/Heading-3/Semibold` | Manrope | 600 | 18 / 26 | -0.01% | Section and card headings |
| `Heading/Heading-4/Semibold` | Manrope | 600 | 16 / 24 | -0.01% | Section and card headings |
| `Body/Body-1/Regular` | Manrope | 400 | 16 / 24 | 0 | Running text |
| `Body/Body-2/Regular` | Manrope | 400 | 14 / 21 | 0 | Running text |
| `Body/Body-3/Regular` | Manrope | 400 | 13 / 20 | 0 | Running text |
| `Label/Label-1/Medium` | Manrope | 500 | 14 / 20 | 0 | Buttons, form labels, UI text |
| `Label/Label-2/Medium` | Manrope | 500 | 12 / 16 | 0 | Buttons, form labels, UI text |
| `Label/Label-3/Medium` | Manrope | 500 | 11 / 14 | 0 | Buttons, form labels, UI text |
| `Caption/Caption-1/Medium` | Manrope | 500 | 10 / 16 | 0 | Metadata and timestamps only |
| `Caption/Caption-1/Semibold` | Manrope | 600 | 10 / 16 | 0 | Metadata and timestamps only |
| `Caption/Caption-2/Medium` | Manrope | 500 | 8 / 13 | 0 | Metadata and timestamps only |
| `Caption/Caption-2/Semibold` | Manrope | 600 | 8 / 13 | 0 | Metadata and timestamps only |
| `Code/Code-1/Regular` | Roboto Mono | 400 | 14 / 21 | 0 | Code blocks and inline code |
| `Code/Code-2/Regular` | Roboto Mono | 400 | 12 / 18 | 0 | Code blocks and inline code |

### Responsive heading scale

| Level | Desktop | Tablet | Phone |
|---|---|---|---|
| h1 | 40/50 | 34/42 | 32/40 |
| h2 | 32/40 | 28/36 | 26/32 |
| h3 | 28/36 | 24/30 | 22/28 |
| h4 | 24/30 | 22/28 | 20/26 |
| h5 | 20/26 | 18/24 | 18/24 |
| h6 | 18/24 | 16/20 | 16/20 |
| body-lg / md / sm | 16/24 · 14/21 · 13/20 | same | same |

Title 1–3 follow this scale. Heading 1–4 are fixed sizes in v1.

## Spacing

4px-based scale with a 2px half step. Bind the semantic name.

| Token | px |
|---|---|
| `Spacing/None` | 0 |
| `Spacing/XS` | 2 |
| `Spacing/SM` | 4 |
| `Spacing/MD` | 8 |
| `Spacing/LG` | 12 |
| `Spacing/XL` | 16 |
| `Spacing/XL+` | 20 |
| `Spacing/2XL` | 24 |
| `Spacing/3XL` | 32 |
| `Spacing/4XL` | 48 |
| `Spacing/5XL` | 64 |
| `Spacing/6XL` | 80 |
| `Spacing/7XL` | 96 |
| `Spacing/8XL` | 128 |

Raw steps: 0, 2, 4, 6, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64, 80, 96, 128.

### Section spacing (Responsive "Jumpers")

| Token | Desktop | Tablet | Phone |
|---|---|---|---|
| `Jumper/64-48` | 64 | 48 | 24 |
| `Jumper/32-24` | 32 | 32 | 28 |
| `Jumper/64-20` | 64 | 40 | 20 |
| `Jumper/96-48` | 96 | 64 | 48 |
| `Jumper/128-12` | 128 | 48 | 12 |

## Layout and grid

| Tier | Columns | Gutter | Margin |
|---|---|---|---|
| Desktop (1440) | 12 | 24 | 32 |
| Intermediate Desktop | 12 | 24 | 32 |
| Tablet (1024) | 8 | 20 | 24 |
| Mobile (375) | 4 | 16 | 16 |

Container max width: **1200px** on every tier.

## Radius

| Token | px | Use |
|---|---|---|
| `Radius/None` | 0 | Tables, full-bleed areas |
| `Radius/Small` | 6 | File-type tiles, small inner elements |
| `Radius/Default` | 8 | Buttons, inputs, chips, menu items |
| `Radius/Large` | 12 | Cards, modals, Prompt Input |
| `Radius/Full` | 9999 | Pills, avatars, badges, progress, switches |

## Elevation

Seven shadow families × five tiers. Tinted families sit under surfaces of the same colour; White lifts surfaces on dark backgrounds.

| Tier | Offset Y | Blur | Spread | Opacity (tinted) | Opacity (White) |
|---|---|---|---|---|---|
| 1 | 1px | 2px | 0 | 18% | 8% |
| 2 | 2px | 8px | 0 | 26% | 14% |
| 3 | 4px | 16px | 0 | 34% | 20% |
| 4 | 8px | 24px | -2px | 42% | 26% |
| 5 | 16px | 32px | -2px | 50% | 32% |

Families and tint: Brand `#b68f39`, Success `#327b53`, Warning `#bd6d26`, Error `#ae3b35`, Info `#32758d`, AI `#a498db`, White `#ffffff`. Style names: `Shadow/<Family>/<1–5>`.

## Paint styles

- `AI/Gradient Accent` — linear, Violet → Magenta → Teal (`AI/Accent/Start|Mid|End`). For the AI mark, sparkles, thin accent strokes, progress and the Generate button. Never a large fill behind text.
- `AI/Gradient Surface` — linear, `AI/Surface/Start|Mid|End`. Quiet wash for AI panels and thinking blocks; the only AI gradient allowed behind body text.
- `Avatar/Image/01–10`, `Avatar/No Avatar Light` (`#eceaef`), `Avatar/No Avatar Dark` (`#57535b`).

## Motion

| Token | Value |
|---|---|
| `Duration/Instant` | 0ms |
| `Duration/Fast` | 120ms |
| `Duration/Normal` | 200ms |
| `Duration/Slow` | 320ms |
| `Duration/Deliberate` | 480ms |
| `Easing/Standard` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `Easing/Enter` | `cubic-bezier(0, 0, 0.2, 1)` |
| `Easing/Exit` | `cubic-bezier(0.4, 0, 1, 1)` |
| `Easing/Emphasized` | `cubic-bezier(0.2, 0, 0, 1)` |
| `Easing/Linear` | `cubic-bezier(0, 0, 1, 1)` |

Motion communicates state change, never decoration. Respect reduced-motion. Anything that streams or loops must have a visible stop control.

## Iconography

Material Symbols, weight 400, 24px frame with 20px glyph. 92 glyphs in Outlined (default), Rounded and Filled. Icons are swapped through instance-swap properties and coloured with `Icon/*` tokens. Flags: AU, CA, GB, US.

## Components

Component conventions:

- Variant axes use consistent names: `Tone`, `Appearance`, `Size`, `State`, `Breakpoint` (Desktop | Mobile).
- Interactive components ship `Default, Hover, Focus, Pressed, Disabled`. Focus adds a 2px `Border/Focus` ring, distinct from Hover.
- Buttons use **Tone** (Brand, Neutral) × **Appearance** (Filled, Outline, Ghost). Brand Ghost is not valid. Sizes Small / Medium / Large.
- Tone-dependent cards (Metric, Status) and Alert are thin shells around one nested content component. Change Tone on the nested instance.
- Icons, slots and optional parts are boolean and instance-swap properties, not variants.

### Base library

**Actions**

- **Button** (75 variants; Tone, Appearance, Size, State) — The primary way someone takes an action, such as saving, submitting, confirming or navigating. Brand Ghost is intentionally not a valid combination.
- **Icon Button** (75 variants; Tone, Appearance, Size, State) — A small icon-only button for compact actions, such as closing a panel or opening a menu.
- **Link** (5 variants; State) — Text that acts as a clickable link, inline in sentences or as a lighter-weight action than a button.
- **Button Group** (1 variant) — A row of related buttons that read as one connected control.

**Foundations & utilities**

- **Logo** (2 variants; Type) — The brand mark for the sample product (Sameer CRM). Initials is the compact gold “SC” badge; Wordmark pairs it with the product name.
- **Container** (3 variants; Breakpoint) — The layout wrapper that centres and constrains page content to the 1200px maximum width.
- **Divider** (2 variants; Orientation) — A thin line that separates sections without adding visual weight.
- **Badge** (30 variants; Type, Appearance, Size) — Small count or dot markers shown next to or on top of other content.
- **Status Badge** (30 variants; Appearance, Emphasis, Size) — A small colour-coded label showing status, such as active or inactive.
- **Tag** (54 variants; Color, Appearance, Size) — A pill-shaped label used to categorise, such as a plan tier or content type.
- **Tag (Interactive States)** (5 variants; State) — A Tag that can be clicked or removed, for managing applied labels such as filters.
- **Chip** (24 variants; Type, State) — A compact token representing one selected item, such as a recipient or a filter value.
- **Loading Dots** (6 variants; Frame) — A small animated inline loading indicator, such as inside a chat bubble.
- **Spinner** (12 variants; Style, Frame) — A spinning indicator for short waits of unknown duration.
- **Skeleton** (1 variant) — A placeholder shape shown while content loads, so the layout does not jump.
- **Progress** (1 variant) — A bar that fills to show how much of a task has completed.

**Inputs & forms**

- **Text Input** (5 variants; State) — A single-line text field with a label and room for helper or error text.
- **Textarea** (5 variants; State) — A multi-line text field for longer input such as descriptions or comments.
- **Search** (5 variants; State) — A text field built for searching, with a search icon.
- **Combobox** (5 variants; State) — Combines typing and choosing, for picking a suggestion or typing a value.
- **Country Code / Phone Selector** (5 variants; State) — A combined country code and phone number field.
- **Helper Text** (4 variants; Type) — The line of guidance or error text shown beneath a field.
- **Placeholder** (4 variants; Type) — The example text inside an empty field.
- **Select** (5 variants; State) — Choose one option from a fixed list, such as a country or a plan.
- **Dropdown** (2 variants; State) — A field that opens a list of options for choosing one value.
- **Dropdown Option** (1 variant) — One selectable row inside a Dropdown list.
- **Checkbox** (18 variants; Checked, State) — Choose one or more options, or turn a single setting on or off.
- **Radio** (12 variants; Selected, State) — Choose exactly one option from a small set.
- **Radio Card** (58 variants; Variant, Layout, Selected, State) — A selectable card for choosing one option from a group, such as a plan. Also provides Selection Card (Variant=Selection Card).
- **Switch** (180 variants; Intent, Size, Value, State) — A toggle for a single on/off setting that takes effect immediately.
- **Slider** (5 variants; State) — Choose a value along a range by dragging a handle.
- **Sentiment Scale** (6 variants; Selected) — A row of faces for quick feedback from very negative to very positive.
- **Sentiment Item** (20 variants; Sentiment, State) — One selectable face within the Sentiment Scale.
- **File Upload Dropzone** (5 variants; State) — An area to drag a file onto, or click to browse, to upload it.
- **Date & Time Picker** (1 variant) — A calendar and time selector for a date, a range or a specific time.
- **Month & Year Picker** (1 variant) — The month and year header used to navigate between months.
- **Day Cell** (8 variants; State) — One selectable day in the calendar grid.
- **Month Cell** (3 variants; State) — One selectable month.
- **Time Selector** (3 variants; State) — One selectable time slot.

**Navigation**

- **Sidebar** (4 variants; Display, Breakpoint) — The persistent navigation panel. Collapsed is icon-only at 72px.
- **Nav Item** (10 variants; Selected, State) — One row in the Sidebar: icon, label and an optional badge. Selected marks the current page with a gold indicator.
- **Top Navigation Bar** (2 variants; Breakpoint) — The upper application bar: brand mark, search, notifications, apps launcher and user menu.
- **Page Header** (2 variants; Breakpoint) — The header at the top of a page body. Desktop places actions to the right; Mobile stacks them below.
- **Tab Item** (5 variants; State) — One tab for switching between views of the same page.
- **Tab Group** (1 variant) — The full row of Tab Items.
- **Breadcrumbs** (1 variant) — A trail showing where someone is within nested pages.
- **Breadcrumb Item** (2 variants; Type) — One clickable step in the trail.
- **Pagination 1** (1 variant) — Controls for moving between pages of results.
- **Pagination 2** (1 variant) — A compact alternate layout.
- **Pagination 3** (1 variant) — A third alternate layout.
- **Page Number** (3 variants; State) — One clickable page number.
- **Command Menu** (2 variants; Breakpoint) — A keyboard-first launcher for jumping anywhere or running a command.
- **Command Item** (4 variants; State) — One command, page or shortcut row.
- **Menu** (1 variant) — A floating list of contextual actions opened from a trigger.
- **Menu Item** (4 variants; State) — One action such as Edit, Duplicate or Delete.

**Data display**

- **Data Table** (2 variants; Breakpoint) — A full table composed from the parts below.
- **Table Toolbar** (2 variants; State) — Search, filters and bulk actions above the table.
- **Table Column** (6 variants; Type) — One column definition, controlling what data shows and how it is sized.
- **Header Cell** (16 variants; State, Column Locked, Filter Applied, Sort) — The header of a column with its sort control.
- **Table Cell (Data Table)** (40 variants; Type, State) — One cell holding one piece of information for a record.
- **Select Cell** (3 variants; Checked) — The checkbox cell used to select a row.
- **Basic Card** (10 variants; Breakpoint, State) — The default content card. Reach for this first.
- **Metric Card** (10 variants; Breakpoint, State) — A thin shell (padding, border, shadow, State) around one nested Metric Content instance.
- **Metric Content** (3 variants; Tone) — Label, icon tile, headline value and a trend row with a nested Sparkline. Tone drives icon, colour and trend line together.
- **Status Card** (10 variants; Breakpoint, State) — A shell around one nested Status Content instance; reports a standing status.
- **Status Content** (5 variants; Tone) — Status dot, title, description and footer. Tone drives surface, border, shadow, icon and title.
- **Chart Card** (10 variants; Breakpoint, State) — A headline number with a small bar chart of recent history.
- **List Card** (10 variants; Breakpoint, State) — Several recent events with a link to the full list.
- **List Row** (10 variants; Breakpoint, State) — One event row: type icon, what happened, who and when.
- **Action Card** (10 variants; Breakpoint, State) — A card built around a single decision, with a primary and optional secondary action.
- **Compact Card** (10 variants; Breakpoint, State) — A single-row card for dense lists.
- **Expandable Card** (10 variants; Breakpoint, State) — A card with a section that can be shown or hidden.
- **Interactive Card** (10 variants; Breakpoint, State) — The whole card is one clickable target through to a record.
- **Card with Icon** (10 variants; Breakpoint, State) — Title and description with a category icon and optional link.
- **With Image** (10 variants; Breakpoint, State) — A card that leads with an image, for browsing content.
- **→ Radio Card** — Not a separate component. Extends Radio Card.
- **→ Alert** — Not a separate component. Extends Alert.
- **Accordion** (1 variant) — A stacked list of sections that expand one at a time.
- **Accordion Item** (2 variants; State) — One collapsible row, with separate labels per state.
- **Avatar** (12 variants; Content, Size) — An image or initials representing a person or account.
- **Bar Chart** (2 variants; Highlight Last) — A small bar chart for recent history inside cards.
- **Sparkline** (3 variants; Tone) — A tiny inline trend line beside a number.
- **Pricing Card** (20 variants; Breakpoint, State, Highlighted) — One pricing plan; Highlighted marks the recommended one.
- **Pricing with Toggle** (2 variants; Breakpoint) — Billing Toggle above three plans side by side.
- **Feature Comparison** (2 variants; Breakpoint) — A table of features across plans.
- **Billing Toggle** (10 variants; Value, State) — A Monthly / Yearly switch with a savings note.

**Feedback & status**

- **Alert** (2 variants; Style) — A message about the result of an action or the state of something. Shell around one content component.
- **Alert Banner Content** (4 variants; Tone) — Content and surface for the flush, inline banner.
- **Alert Card Content** (4 variants; Tone) — Content and surface for the elevated card style.
- **Toast** (4 variants; Type) — A brief, self-dismissing confirmation at the edge of the screen.
- **Tooltip** (1 variant) — A short label shown on hover or focus.
- **Empty State** (1 variant) — Explains why a list, table or page is empty and what to do next.

**Overlays & surfaces**

- **Modal/Dialog** (6 variants; Type, Actions) — A dialog that blocks the page until someone responds.
- **Drawer** (2 variants; Side) — A panel that slides in from the edge for a focused task.
- **Bottom Sheet** (1 variant) — The mobile equivalent of Drawer or Modal, sliding up from the bottom.
- **Popover** (1 variant) — A small floating panel anchored to an element.

### AI library

**AI · Conversation**

- **Chat Container** (13 variants; Context, State) — The shell for the whole assistant: message list, composer and history.
- **Chat Header** (3 variants; Context) — Who the conversation is with and conversation-level controls.
- **Side Panel** (4 variants; Breakpoint, State) — Conversation history panel: docked on desktop, overlay on mobile.
- **Date Divider** (3 variants; Label) — Marks a change of date in the message list.
- **Jump To Latest** (1 variant) — Appears when scrolled up; jumps back to the newest message.
- **Prompt Input** (38 variants; Breakpoint, State) — The composer: text, files, images, record context and voice.
- **Context Chip** (14 variants; Type, Mode) — A removable chip for a linked record added as context.
- **Attachment** (10 variants; Kind, Status, Mode) — Preview of an attached file or image before sending.
- **Voice Indicator** (2 variants; Status) — Confirms voice input is being picked up.
- **User Message** (18 variants; Breakpoint, State) — A sent message, right-aligned.
- **Assistant Message** (18 variants; Breakpoint, State) — A full-width answer that can hold text, code, sources, action cards or tables.
- **Code Block** (2 variants; State) — A formatted code sample in an answer.
- **Source** (4 variants; Type) — A citation pointing to where an answer came from.
- **Action Card** (25 variants; Type, State) — An inline action the assistant proposes, which someone can run directly.
- **Answer Table** (1 variant) — Structured rows and columns inside an answer.
- **Message Actions** (26 variants; Type, Breakpoint, State) — Copy, regenerate, read aloud and share under every message.
- **Version Switcher** (3 variants; Position) — Switch between regenerated versions of an answer.
- **Conversation History** (4 variants; State, Breakpoint) — The list of past conversations.
- **Conversation Row** (5 variants; State) — One past conversation.
- **Thread** (4 variants; Breakpoint, State) — Groups alternate answers or branches of the same conversation.

**AI · Response**

- **Thinking Processing** (6 variants; Breakpoint, State) — Shown while the assistant reasons before answering.
- **Reasoning Status Indicator** (2 variants; Style) — What the assistant is doing right now, such as searching.
- **Generation Progress** (10 variants; Breakpoint, State) — Step-by-step progress for a longer generation.
- **Streaming Response** (4 variants; Breakpoint, State) — The live answer as it streams, with the animated AI accent.
- **Partial Response** (2 variants; Breakpoint) — An answer mid-write, with a blinking cursor.
- **Response Completion** (4 variants; Breakpoint, State) — The transition from streaming to the finished message.
- **Response Interruption** (2 variants; Breakpoint) — After Stop: keeps what was already generated.
- **Response Error** (10 variants; Breakpoint, Type) — Inline failure message with a way to try again.
- **Stop Generation** (16 variants; Layout, Breakpoint, State) — Halts a response mid-generation.
- **Regenerate Response** (12 variants; Breakpoint, State) — Asks for a fresh answer and switches between versions.
- **Retry Response** (5 variants; State) — Re-runs a request that failed.

**AI · Actions**

- **Suggested Prompts** (4 variants; Style, Breakpoint) — Starter questions for an empty conversation.
- **Suggested Prompt** (16 variants; Style, Breakpoint, State) — One starter question.
- **Follow-up Suggestions** (2 variants; Breakpoint) — Suggested next questions under an answer.
- **Follow-up Row** (10 variants; Breakpoint, State) — One suggested follow-up.
- **AI Action Button** (54 variants; Appearance, Size, State) — The general-purpose AI trigger. Uses flat AI tokens, never the gradient.
- **→ AI Action Button presets** — A configuration catalogue of AI Action Button instances, not a separate component.
- **Generate** (12 variants; Breakpoint, State) — The one button allowed the AI gradient; reserved for starting a generation.
- **AI-assisted Input** (12 variants; Breakpoint, State) — A text field with a built-in AI trigger.
- **Transform** (4 variants; Breakpoint, State) — Quick ways to change existing text: tone, translate, shorten, lengthen.
- **Autofill** (6 variants; Breakpoint, State) — Fills several fields at once from existing data.

## Which component to use

**Feedback & status.** Four components can all be described as “showing a message.” They are not interchangeable.

- **Toast** — A brief, self-dismissing confirmation for something that just happened (saved, sent, deleted). Never requires a response.
- **Alert · Banner** — A flush, inline message tied to nearby content: a form validation summary, a page-level warning. Stays until dismissed or the condition changes.
- **Alert · Card** — The same message with more visual weight, usually with a next-step link.
- **Status Card** — The status itself is the subject: system health, account state. A standing fact, not a reaction.
- **Empty State** — Explains why a list, table or page has nothing in it, and what to do next.

**Overlays & surfaces.** All four interrupt the screen to some degree. Choose by how disruptive the moment should feel.

- **Modal** — Moments that need full attention before continuing: a destructive confirmation, a short required form. Blocks everything behind it.
- **Drawer** — A focused task that benefits from its own space, such as editing a record. The page behind stays visible.
- **Bottom Sheet** — The mobile equivalent of Drawer or Modal, sliding up from the bottom.
- **Popover** — The lightest option: a little extra information or a short set of controls anchored to the trigger, dismissed by clicking away.

**Inputs & forms.** Pick based on the number of options and how visible they need to be.

- **Radio vs Checkbox** — Radio when exactly one option must be chosen from a small set. Checkbox when zero, one or several can be chosen, or for a single standalone setting in a form.
- **Radio Card vs Radio** — Radio Card when each option needs more weight or a description (choosing a plan). Plain Radio for short labels.
- **Select vs Dropdown vs Combobox** — Select and Dropdown both pick one value from a fixed list; follow the pattern already on the page. Combobox when someone may also type to filter a long list.
- **Switch vs Checkbox** — Switch for a setting that takes effect immediately. Checkbox for a choice committed when a form is submitted.

**Navigation.** These components work at different scales.

- **Sidebar** — The persistent way to move between the product's main sections.
- **Tabs** — Switching between views of the same page or record, not between unrelated sections.
- **Breadcrumbs** — Where someone is within a nested structure, with a way back up.
- **Command Menu** — A keyboard-first shortcut to jump anywhere or run a command. Additive, never a replacement for the Sidebar.

**Card family.** Reach for Basic Card first; move to a specific card only when the content needs it.

- **Basic Card** — The default.
- **Metric Card** — One key number with a trend. Set Tone on the nested Metric Content: Success, Error or Neutral.
- **Status Card** — A standing status report. Set Tone on the nested Status Content: Success, Error, Warning, Info or Neutral.
- **Interactive Card** — The whole card is one clickable target. Don't nest other interactive elements inside it.
- **List Card** — A summary of recent events built from List Row. Use List Row directly only for custom lists.
- **Selection Card, Variants by Tone** — Not separate components. They extend Radio Card and Alert.

**AI layer.** The AI components nest inside one another, following one conversation from start to finish.

- **The shell** — Chat Container holds Chat Header, the message list, Conversation History alongside it and Prompt Input at the bottom.
- **Starting a turn** — Suggested Prompts fill an empty conversation. Prompt Input (with Context Chip, Attachment and Voice Indicator) sends every message, shown as User Message once sent.
- **The assistant responding** — Thinking Processing, then Streaming Response, landing on Response Completion. Assistant Message is the finished container: Code Block, Source, Action Card or Answer Table as needed.
- **When something goes differently** — Response Error with Retry Response nearby. Response Interruption after Stop Generation. Regenerate Response for an alternate answer, switching versions via Thread.
- **After a response** — Message Actions under every message. Follow-up Suggestions offers a one-click next question.
- **AI Action Button vs Generate** — AI Action Button is the general-purpose AI trigger; Summarize, Explain and Improve are configured instances. Generate is reserved for starting a generation and is the only button allowed the AI gradient.
- **Transform and Autofill** — Separate components: Transform changes existing text in place; Autofill fills several fields at once from existing data.

## Using the library

- **Instance, don't detach.** Detaching a component permanently disconnects it from this library. Future fixes and token updates will never reach a detached copy. Override properties and swap content instead.
- **Respect nested, exposed instances.** Several components (Metric Card, Status Card, Alert) are thin shells wrapping one nested content instance. Edit the nested instance's own properties (its Tone, its text) rather than restyling the shell.
- **Prefer the closest existing variant.** If a component almost fits, check its full variant set before overriding colours or spacing. The variant you need may already exist.
- **Every value traces back to a token.** Typing a raw hex or pixel value inside an instance is a signal to check the Tokens page first.

## Accessibility

**Colour and contrast.** Every token pair (text, icon and border on surface) was checked in both Light and Dark as each component was built.

- [x] Text on surface meets 4.5:1 for body text, 3:1 for large text (18px+, or 16px+ bold)
- [x] Status colours carry an icon or label, never colour alone
- [x] Focus ring meets 3:1 against its adjacent surface in both modes
- [ ] Real product content doesn't drop text below the size a style was designed for
- [ ] Any custom colour outside the token system is checked with a contrast tool
- [ ] Status is never conveyed by colour alone in a new composition

**Focus and keyboard.** Every interactive component ships a State=Focus variant with a visible ring, distinct from Hover.

- [x] Buttons, inputs, cards, menu items and all interactive components have a Focus variant
- [x] The focus ring is never removed or hidden by a component's own styling
- [x] Focus is visually distinct from Hover
- [ ] Tab order follows the visual and logical reading order
- [ ] Everything reachable by mouse is reachable by keyboard
- [ ] Modal, Drawer and Bottom Sheet trap focus and return it on close

**Target sizes.** Interactive elements are sized against a minimum comfortable tap target.

- [ ] Icon Buttons, Close icons and compact controls have at least 40×40px tappable area on Mobile
- [ ] Adjacent row actions and toolbar icons keep enough gap
- [ ] Compact Card and Data Table rows don't shrink targets below 40px on touch
- [ ] Custom icon-only buttons get the same treatment

**Type and readability.** The scale bottoms out at Caption, reserved for metadata and timestamps.

- [x] Every text style has a bound line-height token
- [x] Body text defaults to Text/Primary or Text/Secondary
- [x] Caption styles stay reserved for metadata
- [ ] Long real content is tested for truncation and wrapping

**Motion.** Loading and transition patterns use short, purposeful motion.

- [x] No animation loops without a visible way to stop it (Stop Generation for streaming)
- [x] Motion communicates state change, not decoration
- [ ] Reduced-motion preference is respected at implementation
- [ ] Streaming and auto-playing content can be paused or stopped

**Hand-off to engineering.** This file defines the visual and interaction layer; these items can only be verified in code.

- [ ] Every icon-only control gets a real accessible name (aria-label)
- [ ] Form fields are programmatically associated with their labels; errors are announced
- [ ] Status Card, Alert and Toast copy reads sensibly to a screen reader
- [ ] Streaming AI content uses a polite live region
- [ ] Current tab, page and expanded state are exposed programmatically
- [ ] Data Table headers associate with columns; sort state is announced

Checked items were verified in Figma. Unchecked items must be confirmed in real screens or in code; this system does not claim WCAG compliance on its own.

## Do and don't

- Do bind every colour, space and radius to a token.
- Do use one Brand Filled button per view for the primary action.
- Do pair status colour with an icon or label.
- Do use the nearest existing variant before overriding.
- Don't use primitives (`Color/*`, `Brand/*`) directly in components.
- Don't detach instances.
- Don't use gold for warnings or large surfaces.
- Don't put the AI gradient on anything except the generation moment.
- Don't use Caption styles for primary content.

## CSS variables

```css
:root { /* Light */
  --color-bg: #faf9f7;
  --color-surface: #f5f3ef;
  --color-surface-raised: #ffffff;
  --color-text: #1e1b19;
  --color-text-secondary: #514b44;
  --color-text-tertiary: #756e66;
  --color-text-brand: #765a1b;
  --color-link: #765a1b;
  --color-border: #ded9d0;
  --color-border-strong: #756e66;
  --color-focus: #9a7628;
  --color-primary: #e4b64e;
  --color-primary-hover: #c9a24b;
  --color-on-primary: #121110;
  --color-success: #286443;
  --color-warning: #98561c;
  --color-error: #91302c;
  --color-info: #285f74;
  --color-ai: #574e91;
  --font-sans: 'Manrope', system-ui, sans-serif;
  --font-mono: 'Roboto Mono', ui-monospace, monospace;
  --radius-none: 0px;
  --radius-small: 6px;
  --radius-default: 8px;
  --radius-large: 12px;
  --radius-full: 9999px;
  --space-none: 0px;
  --space-xs: 2px;
  --space-sm: 4px;
  --space-md: 8px;
  --space-lg: 12px;
  --space-xl: 16px;
  --space-xl-plus: 20px;
  --space-2xl: 24px;
  --space-3xl: 32px;
  --space-4xl: 48px;
  --space-5xl: 64px;
  --space-6xl: 80px;
  --space-7xl: 96px;
  --space-8xl: 128px;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --duration-normal: 200ms;
}
[data-theme="dark"] {
  --color-bg: #121110;
  --color-surface: #1e1b19;
  --color-surface-raised: #1e1b19;
  --color-text: #faf9f7;
  --color-text-secondary: #ded9d0;
  --color-text-tertiary: #c7c0b5;
  --color-text-brand: #c9a24b;
  --color-link: #e4b64e;
  --color-border: #514b44;
  --color-border-strong: #756e66;
  --color-focus: #c9a24b;
  --color-primary: #e4b64e;
  --color-primary-hover: #c9a24b;
  --color-on-primary: #121110;
  --color-success: #91ceaa;
  --color-warning: #ffc396;
  --color-error: #e47a73;
  --color-info: #8fc5d5;
  --color-ai: #bfb5e7;
}
```
