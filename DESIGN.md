# DESIGN.md — Klein Blueprint × Classical Atelier (Edition II: Museum Monograph)

Design system monograph for the unofficial Hermes Agent UI/UX concept ([hermesagent.askclaw.dev](https://hermesagent.askclaw.dev/)).

---

## 1. Visual Direction

Instead of generic dark-gradient SaaS cards, the page pairs **17th-century scientific copperplate etchings** with an **architectural cyanotype blueprint & alternating chiaroscuro rhythm**:

- Crisp `1px` exposed ledger rules, hairline vector `PlateMarks`, and a pre-baked `64×64` WebP cotton paper grain tile instead of heavy drop shadows, floating glassmorphism, or runtime `feTurbulence` filters.
- Three-tier **Passe-Partout Mat** depth (`--bg-subtle` outer folio gutters → `--bg` main sheet → `--surface` elevated plate), **Edition-Locked Colophon** provenance strip (`--banner-bg`), and an above-the-fold **Dark Chamber Plinth** framing `PLATE 00`.
- High-saturation architectural chambers (`PLATE 00` specimen plinth, `PLATE II` Blueprint Chamber, Marquee band, featured `Plus` plate, Closing Colophon) calibrated per edition with duotone metallic/ink foil (`--chamber-foil`: silverpoint, gold leaf, oxidized copper, rhodium silver).

---

## 2. Color Tokens (`src/styles/tokens.css`)

### Light Mode — *Chalk Rag × IKB × Silverpoint (`klein` default)*

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Chalk Rag Ground | `--bg` | `#F2F5FC` | Cool museum chalk rag paper |
| Passe-Partout Margin | `--bg-subtle` | `#E3EAF8` | Recessed folio gutters & recessed bands |
| Elevated Sheet | `--surface` | `#FFFFFF` | Crisp lifted specimen sheet |
| Ink Foreground | `--fg` | `#0A1024` | Deep Prussian-charcoal ink |
| Klein Accent | `--accent` | `#0D35D9` | Interactive highlight & links |
| Chamber Plinth Field | `--klein-plate-bg` | `#0B24A8` (`--klein-plate-bg-2`: `#071878`) | Solid chamber plinth & plate field |
| Chamber Band Gradient | `--klein-band-bg` | `#0D2CC4` → `#051363` | Full-bleed `PLATE II`, specimen plinth & colophon |
| Silverpoint Foil | `--brass` / `--chamber-foil` | `#364978` / `#C7D7FE` | Cool silverpoint rules vs luminous chamber foil |
| Colophon Strip | `--banner-bg` / `--banner-fg` | `#0A1747` / `#EEF2FF` | Edition-locked provenance header |
| Status Success | `--success` | `#086A4B` | Active indicator (`>= 4.5:1` across all light surfaces) |

### Print Editions (4 Material Worlds × 2 Polarities = 8 States)

| Edition (`data-edition`) | Light World (`--bg` / `--surface` / `--accent` / `--banner-bg`) | Dark World (`--bg` / `--surface` / `--accent` / `--banner-bg`) | Foil / Folio Label |
| --- | --- | --- | --- |
| `klein` (default) | `#F2F5FC` / `#FFFFFF` / `#0D35D9` / `#0A1747` (Chalk Rag × IKB) | `#04133B` / `#0B256B` / `#8FB0FF` / `#020A24` (Wet Cyanotype) | Silverpoint · `Klein Blueprint · Edition II` |
| `vermilion` | `#EFE6D8` / `#FAF5EC` / `#B31B12` / `#1A1211` (Flax Washi × Sumi) | `#120D0E` / `#24191B` / `#FF8A78` / `#2B0A08` (Kuro-Urushi Lacquer) | Gold Leaf · `Vermilion Woodblock · Edition II` |
| `verdigris` | `#E4EDE8` / `#F5FAF7` / `#065F46` / `#062E22` (Celadon Limestone) | `#041E19` / `#0C382F` / `#5EEAD4` / `#02120F` (Emerald Sanctuary) | Oxidized Copper · `Verdigris Folio · Edition II` |
| `mezzotint` | `#F4F5F7` / `#FFFFFF` / `#364356` / `#101319` (Baryta Fiber Print) | `#0A0C10` / `#131720` / `#B8C5D6` / `#131822` (Darkroom Obsidian) | Rhodium Silver · `Silver Gelatin · Edition IV` |

### Dark Mode — *Wet Prussian Cyanotype (`klein` Dark)*

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Wet Cyanotype Ground | `--bg` | `#04133B` | Rich Prussian darkroom canvas |
| Recessed Cyanotype | `--bg-subtle` | `#071C52` | Passe-partout margins & bands |
| Elevated Plate | `--surface` | `#0B256B` | Card & accordion surface |
| Warm Chalk Ink | `--fg` | `#F4F7FF` | Crisp bright chalk ink |
| Blueprint Highlight | `--accent` | `#8FB0FF` | High-legibility cyanotype accent |
| Primary CTA Fill | `--accent-btn` | `#1D4ED8` | Tuned for WCAG AA contrast on dark grounds |
| Silverpoint Foil | `--brass` | `#B8CCF8` | Cool luminous highlights on dark blueprint |

---

## 3. Typography

- **Display (`Instrument Serif`, weight `400`, regular & italic):** Used for two-line sculptural hero display, plate titles, and `✦` marquee dividers.
- **UI & Body (`Inter` with OpenType features `cv02`, `cv03`, `cv04`, `cv11`):** Clean humanist sans-serif for dense capability tables, pricing allowances, and accordion copy.
- **Folio & CLI (`JetBrains Mono`, `font-variant-numeric: tabular-nums`):** Used for folio labels (`PLATE 00`–`PLATE IV`, `FIG. I.1`–`I.6`), margin notes, sandbox tags, command snippets, and aligned pricing/comparison metrics (`>= 11px` floor site-wide).

---

## 4. Copperplate Engravings & Blend System

Three original International Klein Blue copperplate engravings in `public/assets/` (`plate-hero-atelier.webp`, `plate-celestial-pricing.webp`, `plate-closing-wings.webp`) integrate cleanly across both themes without visible rectangular frames:

- **Light Ground (`.atelier-engraving`):** `mix-blend-mode: multiply` with grayscale-first ink-recoloring (`grayscale(1) contrast(...) sepia(1) hue-rotate(...)` for Vermilion/Verdigris/Mezzotint, `contrast(1.32) saturate(1.38)` for Klein) and a center-clearing multi-stop `mask-image` on `.hero-engraving` (`0.36` opacity on outer wings, softened behind centered subtitle copy).
- **Dark Ground & Chambers (`html[data-theme="dark"] .atelier-engraving`, `.engraving-on-dark`):** `grayscale(1) invert(1) contrast(1.35+) brightness(1.16+)` + edition-calibrated `sepia` / `hue-rotate` / `saturate` + `mix-blend-mode: screen` (`0.42` opacity on `.hero-engraving`) transforms dark-line ink into luminous chalk/cyanotype/platinum etching lines over dark chamber grounds.

---

## 5. Performance Architecture & Audit Refinements

- **Static Pre-Rendering & Zero-React Browser Runtime (`scripts/build-static.mjs`, `src/client.ts`):** Production builds pre-render full semantic HTML via Vite SSR, inline critical minified CSS, self-host Latin `.woff2` fonts (`public/fonts/`), lazy-load below-the-fold `.webp` plates with explicit `width`/`height`, and ship only `~7.9 KB` raw (`~3.0 KB` gzip) native TypeScript to drive all tabs, accordions, theme switching, dynamic 4-edition folio sync, and clipboard actions.
- **Compositor-Only Scroll & Paint:** Pre-baked `64×64` paper grain tile replaces SVG `<feTurbulence>`, sticky surfaces avoid `backdrop-filter`, and the reading-progress hairline runs on `@supports (animation-timeline: scroll())` GPU compositing.
- **Clear Provenance:** Edition-locked provenance notice banner (`--banner-bg` / `--banner-fg`) at top of `App.tsx` and explicit footer attribution in `Footer.tsx` prevent confusion with `https://hermesagent.com/`.
- **Interactive Capabilities (`FeaturesBento.tsx`):** Every bento panel (`I`–`VI`) carries interactive or schematic engineering artifacts (clickable Gateway channel trace diagram, inspectable `MEMORY.md` / `skills/deploy.md` / `USER.md` file excerpts, 24h cron orbital timeline, subagent fan-out connectors, 2×3 toolbelt matrix, and copyable sandbox runner).
- **Theme-Matched Media:** `SurfacesSection.tsx` switches Web previews automatically (`/assets/hero-app-dark.webp`, content-hashed in `dist/`, in dark mode).
- **Baseline-Aligned Pricing & Unclipped Mobile Tabs:** Structured `.price-card-head` heights align all 4 CTA buttons across desktop rows; responsive `.tab-short` labels ensure all 3 hero stage tabs (`Demo`, `Light UI`, `Dark UI`) fit inside `390px` viewports with zero clipping or horizontal overflow.
- **Visual Craft Polish:** Circular **Celestial Medallion** SVG (`public/favicon.svg` + edition-synced `.brand-mark`), 45° diagonal paper × ink swatch bar, edition-locked provenance banner, passe-partout hero gutters (`>= 1280px`), above-the-fold dark chamber plinth (`PLATE 00`), single saturated primary CTA above the fold, frameless archival eyebrow, `7×7` vector SVG `PlateMarks`, `>= 11px` type floor, and explicit solid `background-color` fallbacks on gradient chambers.

---

## 6. Owner Taste Decisions

| Date | Scope | Rejected Choice | Rule |
| --- | --- | --- | --- |
| 2026-12-11 | `edition-4` (`mezzotint`) | Brown / sepia accents (`#5C3A16`, `#5C4324`) and warm stone cast | Zero brown/sepia/umber/bronze tones; 4th edition must be cool neutral **Silver Gelatin** strictly obeying `B >= G >= R` across all surfaces, inks, buttons, and grayscale copperplate filters. |
| 2026-12-11 | `favicon` & `.brand-mark` | Stiff geometric square-bar wings (`rx="6"` box) | Use the circular **Celestial Medallion** SVG with fluid 4-plume soaring wings, astrolabe crown ring, and tapered diagonal alidade distilled from `public/assets/plate-hero-atelier.webp`; sync `.brand-mark` across all 4 editions. |
| 2026-12-11 | `favicon` provenance | Reusing official `hermesagent.com` `48×48` anime portrait PNG | Do not reuse Nous Research's proprietary raster icon on this unofficial `noindex` concept site; keep original vector Celestial Medallion SVG for provenance clarity, Classical Atelier fit, and 4-edition re-inking. |
