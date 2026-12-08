# Hermes Agent — Website UI/UX Redesign (`hermes-site`)

A clean, high-craft UI/UX redesign of [hermesagent.com](https://hermesagent.com/) (Hermes Agent by Nous Research), built with React 19, TypeScript, and Vite.

## Key UI/UX Improvements

- **Dual Light & Dark Polarity:** Replaces full-bleed `#0000f2` blue backgrounds with a crisp Editorial Porcelain light theme and Midnight Obsidian dark theme (`data-theme` toggle with `localStorage` persistence).
- **Interactive Workspace Stage:** Lets visitors switch between an interactive 3-pane demo (3 real workflows + clickable quick-action responses) and high-resolution Light/Dark product screenshots.
- **Asymmetric Bento Features Grid:** Replaces empty blue feature boxes with purposeful mini-UI previews for multi-platform gateway, persistent memory (`MEMORY.md` / auto-skills), cron scheduling, parallel subagents, web/vision tools, and an interactive 5-backend sandbox switcher (`Docker`, `Modal`, `SSH`, `Singularity`, `Local`).
- **Balanced Surfaces Switcher:** Replaces the half-empty surface section with a 2-column switcher for **Hermes Web**, **Hermes Desktop**, and **Hermes CLI** (with one-click copyable install command).
- **Clear Pricing & Self-Hosting Callout:** Presents Free, Plus (`$20/mo`), Super (`$100/mo`), and Ultra (`$200/mo`) as scannable cards with an expandable spec-by-spec comparison table and a dedicated MIT self-hosting banner.
- **Readable FAQ & 5-Column Footer:** Sticky FAQ sidebar paired with accessible accordions and a high-contrast 5-column footer.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## License

Redesigned website source created in `~/2612/hermes-site`; references Hermes Agent (MIT Open Source) by Nous Research.
