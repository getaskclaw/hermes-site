# Hermes Agent — Klein Blueprint × Classical Atelier Redesign (Edition II)

> **Unofficial UI/UX Redesign:** This repository hosts an independent editorial concept and front-end redesign inspired by [hermesagent.com](https://hermesagent.com/) (by Nous Research). It is **not** an official Nous Research site. Live preview: [hermesagent.askclaw.dev](https://hermesagent.askclaw.dev/) (marked `noindex, nofollow`).

## Overview

A classical-atelier **Museum Monograph** and architectural cyanotype redesign of the Hermes Agent landing page authored in **React 19 + TypeScript**, compiled via **build-time SSR static pre-rendering (`scripts/build-static.mjs`)** into pre-rendered HTML with inlined minified CSS, self-hosted `.woff2` fonts, and a `~6 KB` zero-React native interactive runtime (`src/client.ts`).

### Key UX & Visual Highlights

- **Unofficial Site Notice:** Archival brass announcement banner at the top and explicit footer attribution linking directly to [hermesagent.com](https://hermesagent.com/).
- **Bespoke Copperplate Engravings:** Three International Klein Blue 17th-century-style etchings (`plate-hero-atelier.webp`, `plate-celestial-pricing.webp`, `plate-closing-wings.webp`) blended via `mix-blend-mode: multiply` on Archival Ivory paper and inverted cyanotype `screen` mode on dark/Klein surfaces.
- **Tactile Atelier Materiality:** Subtle cold-press cotton paper grain overlay (`feTurbulence`), brass folio coordinates, corner `PlateMarks`, and a `2px` reading progress hairline beneath the sticky navbar.
- **Dual Archival Themes (`Light` & `Dark`):**
  - *Light — Archival Ivory × Klein Ink* (`#f5f2ea` paper, `#101628` charcoal ink, `#1432e8` Klein cobalt accent, `#9a7228` brass).
  - *Dark — Cyanotype Blueprint Midnight* (`#070d26` blueprint ground, `#f2efe7` warm parchment ink, `#2545ea` WCAG AA button accent, `#e0bc73` brass).
- **Alternating Chiaroscuro Plate Structure (`PLATE 00` – `PLATE IV`):**
  - `PLATE 00` (`Hero.tsx`): Two-line `Instrument Serif` headline, copperplate winged astrolabe & rotating celestial rings, architectural stage mat frame (`Demo`, `Light UI`, `Dark UI` — zero clipping on mobile), desktop CLI quick-bar, and full-bleed Klein Blue ecosystem marquee band.
  - `PLATE I` (`FeaturesBento.tsx`): Exposed `1px` architectural grid (`FIG. I.1`–`FIG. I.6`) featuring an interactive Gateway Constellation switcher, clickable persistent memory excerpts, 24h cron timeline, subagent fan-out graph, 2×3 toolbelt matrix, and interactive 5-backend sandbox switcher (`docker`, `modal`, `ssh`, `singularity`, `local`) with command copy.
  - `PLATE II` (`SurfacesSection.tsx`): Full-bleed **Klein Blue Blueprint Chamber** with translucent `40px` drafting grid, brass active indicators, `01` Web / `02` Desktop / `03` CLI selector, and theme-matched preview stage.
  - `PLATE III` (`PricingSection.tsx`): Celestial armillary frontispiece plate framing the aligned 4-column pricing ledger (with drafting-grid Klein cobalt `Plus` plate), Nous Portal link, expandable comparison drawer, and MIT self-hosting callout.
  - `PLATE IV` (`FaqSection.tsx`): Giant architectural `HERMES` ghost watermark behind a smooth CSS grid-transition `Q.01`–`Q.05` accordion, followed by the Klein colophon plate (`ClosingRaysSvg` + winged compass etching) and 5-column footer.

## Project Structure

```text
├── index.html                          # Document shell, fonts, meta & noindex policy
├── vite.config.ts                      # Vite 6 config with relative asset base ("./")
├── DESIGN.md                           # Klein Blueprint × Classical Atelier design monograph
├── public/
│   ├── fonts/                          # Self-hosted Latin woff2 faces (zero external font requests)
│   └── assets/
│       ├── hero-app-light.webp         # Web app light screenshot (1200w)
│       ├── hero-app-dark.webp          # Web app dark screenshot (1200w)
│       ├── plate-hero-atelier.webp     # Winged astrolabe copperplate etching
│       ├── plate-celestial-pricing.webp# Armillary sphere copperplate etching
│       └── plate-closing-wings.webp    # Winged compass rose copperplate etching
├── scripts/
│   └── build-static.mjs                # Vite SSR HTML pre-render + CSS inline + client JS build
└── src/
    ├── App.tsx                         # Dev shell + notice banner & theme state
    ├── entry-server.tsx                # Static SSR markup entrypoint
    ├── client.ts                       # ~6 KB zero-React interactive client runtime
    ├── data/
    │   └── content.ts                  # Structured copy, plans, FAQs, surfaces, and sandboxes
    ├── styles/
    │   ├── tokens.css                  # Archival Ivory, Cyanotype Blueprint, Brass & Klein tokens
    │   └── app.css                     # Plate grids, paper grain, marquee, responsive layout
    └── components/
        ├── ClassicalArt.tsx            # HeroStarburstSvg (astrolabe orbit), ClosingRaysSvg, PlateMarks
        ├── Navbar.tsx                  # Sticky top navigation, theme toggle, scroll hairline
        ├── Hero.tsx                    # PLATE 00 hero stage, engravings, marquee band
        ├── FeaturesBento.tsx           # PLATE I interactive 1px capability ledger (FIG. I.1–I.6)
        ├── SurfacesSection.tsx         # PLATE II full-bleed Klein Blueprint Chamber
        ├── PricingSection.tsx          # PLATE III celestial plate & aligned pricing ledger
        ├── FaqSection.tsx              # PLATE IV watermarked smooth FAQ accordion
        └── Footer.tsx                  # Colophon plate & archival footer
```

## Development

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Pre-render static HTML + inline CSS + build client runtime to dist/
npm test         # Run static + Playwright property test suites (uses PROP_SEED & TARGET_URL)
npm run preview  # Preview dist/ locally
```
