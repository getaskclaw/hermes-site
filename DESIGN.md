# DESIGN.md — Klein Blueprint × Classical Atelier

Design system monograph for the unofficial Hermes Agent UI/UX concept ([hermesagent.askclaw.dev](https://hermesagent.askclaw.dev/)).

---

## 1. Visual Direction

Instead of generic dark-gradient SaaS cards, the page treats software architecture documentation like a **classical print atelier paired with an architectural cyanotype blueprint**:

- Crisp `1px` exposed rules instead of heavy drop shadows or floating glassmorphism.
- Roman-numeral and folio indexing (`PLATE 00`, `PLATE I` – `PLATE IV`, `Q.01` – `Q.05`).
- High-saturation Klein cobalt reserved strictly for structural focal points (featured pricing plate, closing ray band, primary CTA accents).

---

## 2. Color Tokens (`src/styles/tokens.css`)

### Light Mode — *Archival Ivory × Klein Ink*

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Primary Paper | `--bg` | `#f5f2ea` | Warm cotton paper ground |
| Secondary Paper | `--bg-subtle` | `#ede8dc` | Recessed bands & code wells |
| Elevated Sheet | `--surface` | `#faf8f2` | crisp plate surface |
| Ink Foreground | `--fg` | `#101628` | Deep Prussian-charcoal ink |
| Klein Accent | `--accent` | `#1432e8` | Interactive highlight & links |
| Klein Plate Field | `--klein-plate-bg` | `#1026b8` → `#0a1a8a` | Gradient field on featured & closing plates |
| Archival Brass | `--brass` | `#8a6624` | Subdued folio rules & secondary metadata |

### Dark Mode — *Cyanotype Blueprint Midnight*

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Blueprint Ground | `--bg` | `#070d26` | Deep Prussian cyanotype |
| Recessed Blueprint | `--bg-subtle` | `#0a1233` | Subtle grid band contrast |
| Elevated Plate | `--surface` | `#0d1740` | Card & accordion surface |
| Warm Chalk Ink | `--fg` | `#f2efe7` | Low-glare warm parchment text |
| Blueprint Highlight | `--accent` | `#7896ff` | High-legibility indigo link accent |
| Primary CTA Fill | `--accent-btn` | `#2545ea` (`rgb(37, 69, 234)`) | Tuned for WCAG AA contrast on dark grounds |

---

## 3. Typography

- **Display (`Instrument Serif`, weight `400`, regular & italic):** Used for plate titles, hero statements, and editorial pullouts to anchor the classical atelier voice.
- **UI & Body (`Inter` with OpenType features `cv02`, `cv03`, `cv04`, `cv11`):** Clean humanist sans-serif for dense capability tables, pricing allowances, and accordion copy.
- **Folio & CLI (`JetBrains Mono`, tabular figures):** Used for plate labels (`PLATE 00`–`PLATE IV`), sandbox tags, command snippets, and aligned pricing numbers.

---

## 4. Architectural Motifs & Component System

- **Vector Artwork (`src/components/ClassicalArt.tsx`):**
  - `HeroStarburstSvg`: Geometric compass-ray ornament framing the `PLATE 00` hero composition.
  - `ClosingRaysSvg`: Radial Klein-blueprint horizon motif anchoring the closing callout above `Footer.tsx`.
  - `PlateMarks`: Registration hairlines and corner ticks separating `1px` architectural plates.
- **Joined Ledger Pattern:** Sections (`FeaturesBento`, `PricingSection`) share continuous outer borders and internal `1px` dividers rather than detached card gaps, keeping the eye moving across a single composed sheet.

---

## 5. UX & Contrast Audit Refinements

- **Clear Provenance:** Unofficial banner at the top of `App.tsx` and explicit footer attribution in `Footer.tsx` prevent confusion with `https://hermesagent.com/`.
- **Theme-Matched Media:** `SurfacesSection.tsx` switches the Web workspace preview automatically (e.g., `./assets/hero-app-dark.webp` in dark mode) so dark-mode visitors never hit a jarring light screenshot.
- **WCAG AA Dark-Mode Buttons:** `--accent-btn` (`#2545ea`) preserves vibrant Klein-cobalt identity while maintaining accessible text contrast against `#f2efe7` labels.
- **Mobile Navigation & Overflow Guardrails:** Tested across desktop (`1440×900`) and mobile (`390×844`) viewports with zero horizontal overflow (`0px`); mobile hero swaps the wide inline terminal widget for a compact `Desktop & CLI setup ↓` jump link into `PLATE II`.
