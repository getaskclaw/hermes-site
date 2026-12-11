# DESIGN.md — Klein Blueprint × Classical Atelier (Edition II: Museum Monograph)

Design system monograph for the unofficial Hermes Agent UI/UX concept ([hermesagent.askclaw.dev](https://hermesagent.askclaw.dev/)).

---

## 1. Visual Direction

Instead of generic dark-gradient SaaS cards, the page pairs **17th-century scientific copperplate etchings** with an **architectural cyanotype blueprint & alternating chiaroscuro rhythm**:

- Crisp `1px` exposed ledger rules, hairline vector `PlateMarks`, and a pre-baked `64×64` WebP cotton paper grain tile instead of heavy drop shadows, floating glassmorphism, or runtime `feTurbulence` filters.
- Roman-numeral and folio indexing (`FOLIO 00`, `PLATE 00`, `PLATE I` – `PLATE IV`, `FIG. I.1` – `FIG. I.6`, `FIG. III`, `Q.01` – `Q.05`, `COLOPHON`).
- High-saturation International Klein Blue used purposefully as dramatic architectural chambers (`PLATE II` Blueprint Chamber, Marquee band, featured `Plus` plate, Closing Colophon) alternating against quiet Ivory/Cyanotype reading plates.

---

## 2. Color Tokens (`src/styles/tokens.css`)

### Light Mode — *Archival Ivory × Klein Ink*

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Primary Paper | `--bg` | `#f5f2ea` | Warm cotton paper ground |
| Secondary Paper | `--bg-subtle` | `#ede8dc` | Recessed bands & code wells |
| Elevated Sheet | `--surface` | `#faf8f2` | Crisp plate surface |
| Ink Foreground | `--fg` | `#101628` | Deep Prussian-charcoal ink |
| Klein Accent | `--accent` | `#1432e8` | Interactive highlight & links |
| Klein Plate Field | `--klein-plate-bg` | `#1026b8` (`--klein-plate-bg-2`: `#0a1a8a`) | Solid plate field & gradient end on featured plate |
| Klein Chamber Field | `--klein-band-bg` | `#1029cc` → `#08157a` | Full-bleed `PLATE II` & colophon canvas (with `--klein-plate-bg` fallback) |
| Archival Brass | `--brass` | `#745214` | WCAG AA folio rules, corner marks & provenance accents |
| Status Success | `--success` | `#0a6c4d` | Active status indicator (`>= 4.5:1` across all light surfaces) |

### Print Editions (4 Editions × 2 Polarities = 8 States)

| Edition (`data-edition`) | Light Ground / Accent | Dark Ground / Accent | Folio Label |
| --- | --- | --- | --- |
| `klein` (default) | `#f5f2ea` / `#1432e8` | `#070d26` / `#7896ff` | `Klein Blueprint · Edition II` |
| `vermilion` | `#f7f1e8` / `#b52414` | `#160b0c` / `#ff8675` | `Vermilion Woodblock · Edition II` |
| `verdigris` | `#f1f5f0` / `#0b6e52` | `#071714` / `#4fd9ab` | `Verdigris Folio · Edition II` |
| `mezzotint` | `#f6f1e7` / `#6b471e` | `#0e0c0a` / `#e0bc73` | `Sepia Mezzotint · Edition II` |

### Dark Mode — *Cyanotype Blueprint Midnight*

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Blueprint Ground | `--bg` | `#070d26` | Deep Prussian cyanotype |
| Recessed Blueprint | `--bg-subtle` | `#0a1233` | Subtle grid band contrast |
| Elevated Plate | `--surface` | `#0d1740` | Card & accordion surface |
| Warm Chalk Ink | `--fg` | `#f2efe7` | Low-glare warm parchment text |
| Blueprint Highlight | `--accent` | `#7896ff` | High-legibility indigo link accent |
| Primary CTA Fill | `--accent-btn` | `#2545ea` (`rgb(37, 69, 234)`) | Tuned for WCAG AA contrast on dark grounds |
| Archival Brass | `--brass` | `#e0bc73` | Warm luminous foil highlights on dark blueprint |

---

## 3. Typography

- **Display (`Instrument Serif`, weight `400`, regular & italic):** Used for two-line sculptural hero display, plate titles, and `✦` marquee dividers.
- **UI & Body (`Inter` with OpenType features `cv02`, `cv03`, `cv04`, `cv11`):** Clean humanist sans-serif for dense capability tables, pricing allowances, and accordion copy.
- **Folio & CLI (`JetBrains Mono`, `font-variant-numeric: tabular-nums`):** Used for folio labels (`PLATE 00`–`PLATE IV`, `FIG. I.1`–`I.6`), margin notes, sandbox tags, command snippets, and aligned pricing/comparison metrics (`>= 11px` floor site-wide).

---

## 4. Copperplate Engravings & Blend System

Three original International Klein Blue copperplate engravings in `public/assets/` (`plate-hero-atelier.webp`, `plate-celestial-pricing.webp`, `plate-closing-wings.webp`) integrate cleanly across both themes without visible rectangular frames:

- **Light Ground (`.atelier-engraving`):** `mix-blend-mode: multiply` with `contrast(1.12)` and radial edge-feathering `mask-image` makes white engraving margins disappear seamlessly into `#f5f2ea` Ivory paper.
- **Dark Ground & Klein Chambers (`html[data-theme="dark"] .atelier-engraving`, `.engraving-on-dark`):** `grayscale(1) invert(1) brightness(1.16) contrast(1.22) sepia(0.28) hue-rotate(185deg) saturate(1.55)` (with edition-specific hue/saturation overrides in `tokens.css`) + `mix-blend-mode: screen` transforms dark-line ink into luminous chalk/cyanotype etching lines over dark blueprint and chamber grounds.

---

## 5. Performance Architecture & Audit Refinements

- **Static Pre-Rendering & Zero-React Browser Runtime (`scripts/build-static.mjs`, `src/client.ts`):** Production builds pre-render full semantic HTML via Vite SSR, inline critical minified CSS, self-host Latin `.woff2` fonts (`public/fonts/`), lazy-load below-the-fold `.webp` plates with explicit `width`/`height`, and ship only `~7.9 KB` raw (`~3.0 KB` gzip) native TypeScript to drive all tabs, accordions, theme switching, dynamic 4-edition folio sync, and clipboard actions.
- **Compositor-Only Scroll & Paint:** Pre-baked `64×64` paper grain tile replaces SVG `<feTurbulence>`, sticky surfaces avoid `backdrop-filter`, and the reading-progress hairline runs on `@supports (animation-timeline: scroll())` GPU compositing.
- **Clear Provenance:** Archival brass notice banner at top of `App.tsx` and explicit footer attribution in `Footer.tsx` prevent confusion with `https://hermesagent.com/`.
- **Interactive Capabilities (`FeaturesBento.tsx`):** Every bento panel (`I`–`VI`) carries interactive or schematic engineering artifacts (clickable Gateway channel trace diagram, inspectable `MEMORY.md` / `skills/deploy.md` / `USER.md` file excerpts, 24h cron orbital timeline, subagent fan-out connectors, 2×3 toolbelt matrix, and copyable sandbox runner).
- **Theme-Matched Media:** `SurfacesSection.tsx` switches Web previews automatically (`/assets/hero-app-dark.webp`, content-hashed in `dist/`, in dark mode).
- **Baseline-Aligned Pricing & Unclipped Mobile Tabs:** Structured `.price-card-head` heights align all 4 CTA buttons across desktop rows; responsive `.tab-short` labels ensure all 3 hero stage tabs (`Demo`, `Light UI`, `Dark UI`) fit inside `390px` viewports with zero clipping or horizontal overflow.
- **Visual Craft Polish:** Single saturated primary CTA above the fold (Navbar CTA uses `.btn-secondary`, active Stage tab uses elevated surface styling), frameless archival eyebrow, `7×7` vector SVG `PlateMarks` with generous mat clearance, `>= 11px` type floor, and explicit solid `background-color` fallbacks on gradient chambers.
