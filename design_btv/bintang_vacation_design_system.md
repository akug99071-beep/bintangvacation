---
name: "Bintang Vacation — Design System"
description: "Editorial navy, crisp white, and warm gold design system for Bintang Vacation's Java domestic travel experiences."
---

## Overview

Bintang Vacation embodies **Editorial Hospitality**: warm, trustworthy, and unhurried, tailored for Indonesian families, couples, and small groups planning short trips across Jakarta, Bandung, Yogyakarta, and Malang. The interface pairs deep maritime navy (`#0F224A`) with crisp porcelain white (`#FFFFFF` / `#FBF8FD`) and refined champagne gold (`#C9A24D`) accents. High-contrast serif headlines evoke boutique concierge curation, while clean geometric sans-serif body text keeps pricing, inclusions, and itineraries effortless to scan.

## Colors

The palette anchors on **Deep Navy** (`#0F224A`) for authority and trust, **Porcelain White** (`#FFFFFF` / `#FBF8FD`) for generous breathing room, and **Champagne Gold** (`#C9A24D`) for curated highlights, star ratings, and featured badges. Accessible `gold` (`#795900`) and `gold-container` (`#FFDF9F`) ensure text and badges always pass WCAG AA contrast.

- **Navy (`primary` / `primary-container`):** Anchors primary actions, hero framing, and footer contrast.
- **White (`surface` / `surface-container-lowest`):** Keeps package cards, blog stories, and FAQs airy and scannable.
- **Gold (`brand-gold` / `gold`):** Used sparingly for featured trip badges, ratings, and subtle editorial dividers.

```yaml
colors:
  brand-navy: "#0F224A"
  brand-gold: "#C9A24D"
  brand-white: "#FFFFFF"
  gold-50: "#947221"
  gold-80: "#EBC168"
  gold-90: "#FFDF9F"
  gold-95: "#FFEFD4"
  light:
    primary: "#0F224A"
    on-primary: "#FFFFFF"
    primary-container: "#1D2F57"
    on-primary-container: "#DAE2FF"
    secondary: "#585E71"
    on-secondary: "#FFFFFF"
    secondary-container: "#DADFF5"
    on-secondary-container: "#151B2B"
    gold: "#795900"
    on-gold: "#FFFFFF"
    gold-container: "#FFDF9F"
    on-gold-container: "#261A00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF8FD"
    on-background: "#1B1B1E"
    surface: "#FBF8FD"
    surface-dim: "#DBD9DD"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3F7"
    surface-container: "#EFEDF1"
    surface-container-high: "#E9E7EB"
    surface-container-highest: "#E4E2E6"
    on-surface: "#1B1B1E"
    surface-variant: "#E1E2EC"
    on-surface-variant: "#45464E"
    outline: "#75777F"
    outline-variant: "#C5C6D0"
    inverse-surface: "#0F224A"
    inverse-on-surface: "#F2F0F4"
    inverse-primary: "#B5C6F7"
  dark:
    primary: "#B5C6F7"
    on-primary: "#051941"
    primary-container: "#0F224A"
    on-primary-container: "#DAE2FF"
    secondary: "#C0C6DC"
    on-secondary: "#2A3041"
    secondary-container: "#404658"
    on-secondary-container: "#DCE2F8"
    gold: "#F3BF48"
    on-gold: "#402D00"
    gold-container: "#5C4300"
    on-gold-container: "#FFDF9F"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0B1324"
    on-background: "#E4E2E6"
    surface: "#0B1324"
    surface-dim: "#070D1A"
    surface-bright: "#1D2F57"
    surface-container-lowest: "#070D1A"
    surface-container-low: "#0F1A33"
    surface-container: "#142242"
    surface-container-high: "#1D2F57"
    surface-container-highest: "#273C6B"
    on-surface: "#E4E2E6"
    surface-variant: "#2A3041"
    on-surface-variant: "#C5C6D0"
    outline: "#8F9099"
    outline-variant: "#45464E"
    inverse-surface: "#FBF8FD"
    inverse-on-surface: "#1B1B1E"
    inverse-primary: "#0F224A"
```

## Typography

Bintang Vacation uses **Playfair** for editorial display and section headlines, **Poppins** for clear, approachable interface copy and itineraries, and **Red Hat Mono** for tabular prices, durations, and booking codes. Every display or headline level above `32px` has a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Poppins"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a **Fixed-Max-Width Grid** (`max-w-7xl` / `1240px`) on a strict `8px` spacing rhythm with `4px` micro-steps. Sections breathe generously (`64px`–`80px` vertical separation) while card internals stay compact and scannable. On mobile viewports (`<768px`), multi-column grids collapse to a single column with `20px` side margins.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface` -> `surface-container-low` -> `surface-container-lowest` crisp white cards) paired with subtle `outline-variant` hairlines (`1px`) and soft navy-tinted ambient shadows (`0 8px 24px rgba(15, 34, 74, 0.06)`). Avoid heavy drop shadows or frosted-glass blur.

## Shapes

Cards, search bars, and buttons use approachable, tailored radii: `12px` (`md`) for package and blog cards, `8px` (`DEFAULT`) for buttons and inputs, and `9999px` (`full`) for duration pills and city filter chips.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, crisp, and purposeful. Interactive hover and tab transitions resolve in `150ms`, while accordion panels and modal drawers decelerate smoothly over `250ms`. Only animate `transform`, `opacity`, and color; respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, clear, and reassuring Indonesian hospitality (e.g., *"Jelajahi Bandung, Yogyakarta, Jakarta, dan Malang dengan itinerary rapi dan harga transparan"*). Avoid stiff corporate jargon or over-hyped promo cliches.
- **Capitalisation:** Sentence case for headings, FAQ questions, and button labels; Title Case for city names and package titles.
- **Button and action labels:** Action-oriented Indonesian verbs: *"Lihat Paket"*, *"Pesan Sekarang"*, *"Tanya via WhatsApp"*, *"Baca Selengkapnya"*.
- **Numbers, dates, and units:** Indonesian Rupiah formatted as `Rp 1.450.000` with `/ pax` or `/ orang`, durations as `2H1M`, `3H2M`, `4H3M`, and dates in Indonesian (`23 Des 2026`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
