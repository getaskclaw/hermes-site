<div align="center">

<h1>Hermes Agent</h1>

<p><strong>Classical Atelier × Archival Print Redesign — 4 Print Editions × Light &amp; Dark</strong></p>

<p>
  <a href="https://hermesagent.askclaw.dev/"><strong>Live Preview</strong></a> ·
  <a href="https://hermesagent.com/"><strong>Official Site</strong></a> ·
  <a href="./DESIGN.md"><strong>Design Notes</strong></a>
</p>

</div>

> [!NOTE]
> **Unofficial Redesign:** Independent UI/UX concept inspired by [hermesagent.com](https://hermesagent.com/) (by Nous Research). Not an official Nous Research site (`noindex, nofollow`).

## Print Editions

All 4 editions dynamically sync both the Hero right margin folio (`EDITION II · ...`) and Stage folio bar (`... · Edition II`) via `src/client.ts` with zero React runtime:

| Edition | Light (Archival Rag Paper) | Dark (Nocturne Cyanotype) |
| :--- | :---: | :---: |
| **Klein Atelier**<br>Cobalt & brass (`Klein Blueprint · Edition II`) | ![Klein Atelier Light](docs/screenshots/klein-light.webp)<br>*Klein Atelier* | ![Klein Atelier Dark](docs/screenshots/klein-dark.webp)<br>*Cyanotype Night* |
| **Vermilion Woodblock**<br>Cinnabar & lacquer (`Vermilion Woodblock · Edition II`) | ![Vermilion Woodblock Light](docs/screenshots/vermilion-light.webp)<br>*Vermilion Woodblock* | ![Vermilion Woodblock Dark](docs/screenshots/vermilion-dark.webp)<br>*Lacquer Nocturne* |
| **Verdigris Folio**<br>Malachite & slate (`Verdigris Folio · Edition II`) | ![Verdigris Folio Light](docs/screenshots/verdigris-light.webp)<br>*Verdigris Folio* | ![Verdigris Folio Dark](docs/screenshots/verdigris-dark.webp)<br>*Pine-Slate Nocturne* |
| **Sepia Mezzotint**<br>Iron-gall umber (`Sepia Mezzotint · Edition II`) | ![Sepia Mezzotint Light](docs/screenshots/mezzotint-light.webp)<br>*Sepia Mezzotint* | ![Sepia Mezzotint Dark](docs/screenshots/mezzotint-dark.webp)<br>*Obsidian Folio* |

## Why It's Built This Way

- **Zero-React Static SSR:** Pre-rendered HTML with inlined CSS, root-anchored content-hashed `.webp` assets, self-hosted Latin `.woff2` fonts, and a `7.9 KB` (`3.0 KB` gzip) native client runtime ([src/client.ts](src/client.ts)).
- **0 KB Extra Theme Assets:** All 4 print editions re-ink the same 3 copperplate `.webp` engravings via luminance-calibrated CSS filters (`multiply` / `screen`) and sync dynamic folio labels across tabs via `localStorage`.
- **Craft & Contrast Guarantees:** Single primary focal CTA above the fold, de-boxed archival eyebrow, vector `7×7` `PlateMarks`, `>= 11px` type floor with `tabular-nums`, WAI-ARIA tabs/radiogroups, and WCAG AA `>= 4.5:1` proved across all 8 edition × polarity states.
- **Verified Quality Gates:** 15 deterministic static + Playwright property tests (`P01`–`P19`) covering contrast, zero overflow (`320px–1920px`), persistence, and 40-step fuzzing, plus `100/100` (`0 errors, 0 warnings`) on the `ui-design-craft` headless Chromium showcase audit.

## Quick Start

```bash
npm install
npm run dev          # Local Vite dev server
npm run build        # Static SSR + inlined CSS + content-hashed assets
npm run test:static  # Zero-browser static invariants (P01–P04, P14)
npm test             # Full static + Playwright property suite (P01–P19; supports PLAYWRIGHT_MODULE=...)
```
