# Hermes Agent — Klein Blueprint × Classical Atelier Redesign

> **Unofficial UI/UX Redesign:** This repository hosts an independent editorial concept and front-end redesign inspired by [hermesagent.com](https://hermesagent.com/) (by Nous Research). It is **not** an official Nous Research site. Live preview: [hermesagent.askclaw.dev](https://hermesagent.askclaw.dev/) (marked `noindex, nofollow`).

## Overview

A classical-atelier and architectural cyanotype redesign of the Hermes Agent landing page built with **React 19**, **TypeScript**, **Vite 6** (`base: "./"`), and **lucide-react**.

### Key UX & Visual Highlights

- **Unofficial Site Notice:** Persistent top announcement bar and footer disclaimer linking directly to [hermesagent.com](https://hermesagent.com/).
- **Dual Archival Themes (`Light` & `Dark`):**
  - *Light — Archival Ivory × Klein Ink* (`#f5f2ea` paper, `#101628` charcoal ink, `#1432e8` Klein cobalt accent).
  - *Dark — Cyanotype Blueprint Midnight* (`#070d26` blueprint ground, `#f2efe7` warm parchment ink, `#2545ea` WCAG AA button accent).
- **Editorial Plate Structure (`PLATE 00` – `PLATE IV`):**
  - `PLATE 00` (`Hero.tsx`): Classical display typography (`Instrument Serif`), interactive demo link, theme-matched application screenshot stage, desktop CLI install bar, and mobile `Desktop & CLI setup ↓` anchor.
  - `PLATE I` (`FeaturesBento.tsx`): Exposed `1px` architectural grid (`I`–`VI`) with an interactive 5-backend sandbox switcher (`local`, `docker`, `daytona`, `modal`, `singularity`).
  - `PLATE II` (`SurfacesSection.tsx`): `01` Web / `02` Desktop / `03` CLI surface selector pairing theme-matched web previews (`./assets/hero-app-dark.webp` in dark mode) with setup instructions.
  - `PLATE III` (`PricingSection.tsx`): Joined 4-column pricing ledger featuring a Klein-cobalt featured `Plus` card, allowance breakdowns, Nous Portal billing link, expandable plan comparison table, and MIT self-hosting callout.
  - `PLATE IV` (`FaqSection.tsx`): `Q.01`–`Q.05` editorial accordion plus a Klein-cobalt closing band (`ClosingRaysSvg`) and 5-column archival footer.

## Project Structure

```text
├── index.html                  # Document shell, fonts, meta & noindex policy
├── vite.config.ts              # Vite 6 config with relative asset base ("./")
├── DESIGN.md                   # Klein Blueprint × Classical Atelier design monograph
└── src/
    ├── App.tsx                 # Unofficial notice banner, theme state, layout shell
    ├── data/
    │   └── content.ts          # Structured copy, plans, FAQs, surfaces, and sandboxes
    ├── styles/
    │   ├── tokens.css          # Archival Ivory & Cyanotype Blueprint CSS variables
    │   └── app.css             # Plate grid rules, typography, responsive layout
    └── components/
        ├── ClassicalArt.tsx    # HeroStarburstSvg, ClosingRaysSvg, PlateMarks
        ├── Navbar.tsx          # Sticky top navigation & theme toggle
        ├── Hero.tsx            # PLATE 00 hero stage & install quick-bar
        ├── FeaturesBento.tsx   # PLATE I 1px architectural feature ledger
        ├── SurfacesSection.tsx # PLATE II Web / Desktop / CLI switcher
        ├── PricingSection.tsx  # PLATE III plan ledger & comparison drawer
        ├── FaqSection.tsx      # PLATE IV FAQ accordion
        └── Footer.tsx          # Klein closing band & archival footer
```

## Development

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Type-check and build production bundle to dist/
npm run preview  # Preview dist/ locally
```
