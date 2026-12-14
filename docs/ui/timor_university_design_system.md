---
name: "TIMOR University — Design System"
description: "Apple-inspired editorial minimalism paired with verifiable Web3 clarity for TIMOR University's student, instructor, and admin experiences."
---

## Overview

TIMOR University pairs Apple-grade editorial restraint with transparent on-chain education mechanics. The interface is calm, spacious, and authoritative: generous breathing room around a single focal point per section, crisp typographic scale, tonal surface layering instead of heavy borders, and precise cobalt-blue accents reserved for primary actions and verified states.

Designed primarily in a high-key light mode for effortless reading and trust, with full dark-mode token parity for future studio and night-study views. Every Web3 concept—wallet sign-in, USDC-to-TIMOR exchange, 24-hour escrow protection, and ERC-721 completion certificates—is presented in plain, human language with unambiguous status pairing (text + icon, never color alone).

## Colors

The palette pairs Apple-inspired **Obsidian Charcoal** (`#191B21`) for primary buttons, brand marks, and high-emphasis controls with refined **Titanium Slate** (`#3D414A`) for secondary links and optical accents. Cool alabaster surfaces (`#FAF8FF`, `#FFFFFF`, `#F2F3FF`) and translucent frosted-glass layers (`backdrop-blur-xl`) let subtle atmospheric tints show through without compromising legibility.

```yaml
colors:
  success: "#1F5E4B"
  on-success: "#FFFFFF"
  success-container: "#EBF4F1"
  on-success-container: "#134234"
  warning: "#8C5319"
  on-warning: "#FFFFFF"
  warning-container: "#F9F1E8"
  on-warning-container: "#5E350B"
  light:
    primary: "#191B21"
    on-primary: "#FFFFFF"
    primary-container: "#2E3037"
    on-primary-container: "#E2E2EA"
    secondary: "#3D414A"
    on-secondary: "#FFFFFF"
    secondary-container: "#EAECEF"
    on-secondary-container: "#1E2026"
    tertiary: "#4B4E58"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#E5E7EB"
    on-tertiary-container: "#1F2128"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8FF"
    on-background: "#181B25"
    surface: "#FAF8FF"
    surface-dim: "#D7D9E7"
    surface-bright: "#FAF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F3FF"
    surface-container: "#EBEDFB"
    surface-container-high: "#E5E7F5"
    surface-container-highest: "#E0E2F0"
    on-surface: "#181B25"
    surface-variant: "#E3E2E7"
    on-surface-variant: "#46464B"
    outline: "#76777B"
    outline-variant: "#C7C6CB"
    inverse-surface: "#2D303B"
    inverse-on-surface: "#EEF0FE"
    inverse-primary: "#C5C6CE"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#E2E2EA"
    on-primary: "#191B21"
    primary-container: "#2E3037"
    on-primary-container: "#E2E2EA"
    secondary: "#AAC7FF"
    on-secondary: "#002F65"
    secondary-container: "#005CBA"
    on-secondary-container: "#DFE8FF"
    tertiary: "#B8C3FF"
    on-tertiary: "#002388"
    tertiary-container: "#001252"
    on-tertiary-container: "#DDE1FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#10131D"
    on-background: "#E0E2F0"
    surface: "#10131D"
    surface-dim: "#10131D"
    surface-bright: "#363944"
    surface-container-lowest: "#0A0E17"
    surface-container-low: "#181B25"
    surface-container: "#1C1F29"
    surface-container-high: "#262A34"
    surface-container-highest: "#31343F"
    on-surface: "#E0E2F0"
    surface-variant: "#46464B"
    on-surface-variant: "#C7C6CB"
    outline: "#909095"
    outline-variant: "#46464B"
    inverse-surface: "#E0E2F0"
    inverse-on-surface: "#2D303B"
    inverse-primary: "#5D5E65"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

Display and section headings use **Plus Jakarta Sans** with tight tracking for an Apple-like geometric editorial presence. Functional body copy uses **Rubik** for clean legibility alongside CJK characters. Wallet addresses, TIMOR/USDC amounts, block heights, and transaction hashes use **Fira Code** with `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Rubik"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Rubik"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Rubik"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Rubik"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Rubik"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Rubik"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Fira Code"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Fira Code"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a **Fixed-Max-Width Grid** (`max-w-[1280px]`, 12 columns, `24px` gutters) with generous vertical section rhythm (`64px`–`96px` between major bands) so every section breathes like an Apple product page. Mobile screens collapse to a **Fluid Grid** with `16px`–`20px` outer margins and single-column card stacks.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** and generous whitespace rather than heavy drop shadows or thick borders:

- Base canvas sits on `light-surface` (`#FAF8FF`).
- Elevated content cards sit on `light-surface-container-lowest` (`#FFFFFF`) with a whisper-soft `1px` `light-outline-variant` border at low opacity and subtle ambient shadow (`0 8px 30px rgba(25, 27, 35, 0.04)`).
- Sticky top navigation uses frosted glass (`backdrop-blur-md` over translucent `light-surface-container-lowest/85`) with a hairline bottom divider.
- Nested interactive pills and filter bars use `light-surface-container-low` (`#F3F3FE`).

## Shapes

Generous, precision-machined radii unify hardware-like polish across cards, buttons, and status badges. Primary CTA buttons and filter chips use full pill geometry (`9999px`), while course cards and modal sheets use `20px`–`28px` radii.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, tactile, and restrained. Hover states and filter transitions respond within `120ms`, while drawers and modals decelerate smoothly over `240ms`. Only `transform`, `opacity`, and color properties animate.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Language & Tone:** Simplified Chinese for all user-facing copy, paired with standard Web3 asset tickers (`TIMOR`, `USDC`, `ERC-721`, `EVM`). Tone is clear, trustworthy, and free of hype or marketing fluff.
- **Terminology:** Consistently use 「选课」「兑换」「购课」「24 小时保护期」「免试结课」「考试结课」「NFT 证书」「TIMOR 奖励」—matching the PRD glossary.
- **Action Labels:** Verb-first outcomes（「连接钱包」「兑换 TIMOR」「立即购课」「继续学习」「查看证书」).
- **Numbers & Units:** Always append asset units (`1,000 TIMOR`, `500 USDC`), use `tabular-nums`, and show both text and icon for every status badge.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
