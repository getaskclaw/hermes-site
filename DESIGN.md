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

### Light Mode — *Alabaster Cotton Rag × Ultramarine Cobalt × Nocturne Obsidian (`klein` default)*

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Alabaster Cotton Ground | `--bg` | `#F8F8F5` | Warm museum cotton rag paper |
| Passe-Partout Margin | `--bg-subtle` | `#F0EFEA` | Recessed stone folio gutters & bands |
| Elevated Sheet | `--surface` | `#FFFFFF` | Crisp lifted specimen sheet |
| Ink Foreground | `--fg` | `#0B0E17` | Deep obsidian ink |
| Ultramarine Accent | `--accent` | `#1647B8` | Interactive highlight & italic display |
| Chamber Plinth Field | `--klein-plate-bg` | `#0A1022` (`--klein-plate-bg-2`: `#060A16`) | Obsidian museum plinth & featured monolith |
| Chamber Band Gradient | `--klein-band-bg` | `#0E1730` → `#060B18` | Full-bleed `PLATE II`, specimen plinth & colophon |
| Silverpoint Foil | `--brass` / `--chamber-foil` | `#4A5568` / `#C5D5F8` | Archival slate rules vs luminous chamber foil |
| Colophon Strip | `--banner-bg` / `--banner-fg` | `#0A0E1A` / `#E6ECF8` | Whisper-thin edition-locked provenance strip |
| Status Success | `--success` | `#086A4B` | Active indicator (`>= 4.5:1` across all light surfaces) |

### Print Editions (4 Material Worlds × 2 Polarities = 8 States)

| Edition (`data-edition`) | Light World (`--bg` / `--surface` / `--accent` / `--banner-bg`) | Dark World (`--bg` / `--surface` / `--accent` / `--banner-bg`) | Foil / Folio Label |
| --- | --- | --- | --- |
| `klein` (default) | `#F8F8F5` / `#FFFFFF` / `#1647B8` / `#0A0E1A` (Alabaster × Cobalt) | `#070B16` / `#10182C` / `#7DA8FF` / `#040710` (Nocturne Obsidian) | Silverpoint · `Klein Blueprint · Edition II` |
| `vermilion` | `#F5F0E6` / `#FCF9F2` / `#B31B12` / `#160E0D` (Kyoto Washi × Sumi) | `#100B0B` / `#201618` / `#FF8A78` / `#1A0A09` (Kuro-Urushi Lacquer) | Gold Leaf · `Vermilion Woodblock · Edition II` |
| `verdigris` | `#EDF2EF` / `#F9FCFA` / `#065F46` / `#071A14` (Botanical Limestone) | `#051410` / `#0E2922` / `#5EEAD4` / `#030F0C` (Emerald Sanctuary) | Oxidized Copper · `Verdigris Folio · Edition II` |
| `mezzotint` | `#F6F7F9` / `#FFFFFF` / `#2D394B` / `#0D1016` (Baryta Fiber Print) | `#090B0F` / `#131720` / `#B8C5D6` / `#0E121A` (Darkroom Obsidian) | Rhodium Silver · `Silver Gelatin · Edition IV` |

### Dark Mode — *Nocturne Prussian Obsidian (`klein` Dark)*

| Role | Token | Value | Notes |
| --- | --- | --- | --- |
| Nocturne Ground | `--bg` | `#070B16` | Deep Prussian obsidian canvas |
| Recessed Ground | `--bg-subtle` | `#0B1121` | Passe-partout margins & bands |
| Elevated Plate | `--surface` | `#10182C` | Card & accordion surface |
| Crisp Chalk Ink | `--fg` | `#F3F6FC` | High-contrast chalk ink |
| Cobalt Highlight | `--accent` | `#7DA8FF` | High-legibility cyanotype accent |
| Primary CTA Fill | `--accent-btn` | `#1B4DC2` | Tuned for WCAG AA contrast on dark grounds |
| Silverpoint Foil | `--brass` | `#B4C6EA` | Cool luminous highlights on dark blueprint |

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
