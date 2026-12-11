<div align="center">

<p>
  <img src="public/favicon.svg" alt="Hermes Agent Astrolabe &amp; Winged Seal" width="72" height="72" />
</p>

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

All 4 editions dynamically sync both the Hero right margin folio (`EDITION II/IV · ...`) and Stage folio bar (`... · Edition II/IV`) via `src/client.ts` with zero React runtime:

| Edition | Light (Paper & Ink) | Dark (Nocturne & Foil) |
| :--- | :---: | :---: |
| **Klein Atelier**<br>Chalk rag, IKB & silverpoint (`Klein Blueprint · Edition II`) | ![Klein Atelier Light](docs/screenshots/klein-light.webp)<br>*Chalk Rag × IKB* | ![Klein Atelier Dark](docs/screenshots/klein-dark.webp)<br>*Wet Prussian Cyanotype* |
| **Vermilion Woodblock**<br>Flax washi, cinnabar & sumi (`Vermilion Woodblock · Edition II`) | ![Vermilion Woodblock Light](docs/screenshots/vermilion-light.webp)<br>*Flax Washi × Cinnabar* | ![Vermilion Woodblock Dark](docs/screenshots/vermilion-dark.webp)<br>*Kuro-Urushi Lacquer* |
| **Verdigris Folio**<br>Celadon limestone & copper (`Verdigris Folio · Edition II`) | ![Verdigris Folio Light](docs/screenshots/verdigris-light.webp)<br>*Celadon Limestone* | ![Verdigris Folio Dark](docs/screenshots/verdigris-dark.webp)<br>*Emerald Sanctuary* |
| **Silver Gelatin**<br>Baryta paper, carbon & titanium (`Silver Gelatin · Edition IV`) | ![Silver Gelatin Light](docs/screenshots/mezzotint-light.webp)<br>*Baryta Fiber Print* | ![Silver Gelatin Dark](docs/screenshots/mezzotint-dark.webp)<br>*Darkroom Obsidian* |

## Why It's Built This Way

- **Zero-React Static SSR:** Pre-rendered HTML with inlined CSS, root-anchored content-hashed `.webp` assets, self-hosted Latin `.woff2` fonts, and a `7.9 KB` (`3.0 KB` gzip) native client runtime ([src/client.ts](src/client.ts)).
- **8 Distinct Material Worlds:** Passe-partout three-tier tonal depth, edition-locked provenance strip, above-the-fold dark specimen plinth, 45° split paper × ink swatch selector, and grayscale-first copperplate engraving re-inking (`0 KB` extra theme assets).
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
