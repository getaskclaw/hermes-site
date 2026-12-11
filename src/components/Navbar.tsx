import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { LINKS, PRINT_EDITIONS } from "../data/content";

export function HermesWingIcon({ size }: { size?: number }) {
  return (
    <svg width={size ?? "100%"} height={size ?? "100%"} viewBox="0 0 64 64" fill="none" style={{ display: "block" }} aria-hidden="true">
      <rect width="64" height="64" rx="6" fill="var(--klein-plate-bg)" />
      <rect x="1" y="1" width="62" height="62" rx="5" stroke="var(--chamber-foil)" strokeOpacity="0.55" strokeWidth="2" />
      <rect x="5.5" y="5.5" width="53" height="53" rx="2.5" fill="var(--accent)" fillOpacity="0.24" stroke="var(--chamber-foil)" strokeOpacity="0.28" strokeWidth="1" />
      <path d="M8 11V8H11M53 8H56V11M56 53V56H53M11 56H8V53" stroke="var(--chamber-foil)" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="32" cy="13" r="3" stroke="var(--chamber-foil)" strokeWidth="2" />
      <path d="M22 21.25A17 17 0 0 1 42 21.25M21 48A17 17 0 0 0 43 48" stroke="var(--chamber-foil)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M25 24A13 13 0 0 1 39 24M24 45.25A13 13 0 0 0 40 45.25M32 18V23.5M32 47.5V54.5" stroke="var(--chamber-foil)" strokeOpacity="0.42" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M6 15.5C11.5 17.5 18.5 22.5 25 27.5V32.2C19 28.5 13 24.5 8.5 21.2L6 15.5ZM9.5 26.2C14.5 29.2 19.8 32.3 25 35.3V39.6C20.2 36.8 15.8 34 12 31.4L9.5 26.2ZM14 36.8C17.5 38.8 21.2 40.8 25 42.6V46.6C21.8 45 19 43.3 16.5 41.6L14 36.8ZM58 15.5C52.5 17.5 45.5 22.5 39 27.5V32.2C45 28.5 51 24.5 55.5 21.2L58 15.5ZM54.5 26.2C49.5 29.2 44.2 32.3 39 35.3V39.6C43.8 36.8 48.2 34 52 31.4L54.5 26.2ZM50 36.8C46.5 38.8 42.8 40.8 39 42.6V46.6C42.2 45 45 43.3 47.5 41.6L50 36.8Z" fill="var(--klein-plate-fg)" />
      <path d="M32 25.5L33.9 33.6L37.2 35.5L33.9 37.4L32 45.5L30.1 37.4L26.8 35.5L30.1 33.6Z" fill="var(--klein-plate-fg)" />
      <circle cx="32" cy="35.5" r="1.3" fill="var(--klein-plate-bg)" />
    </svg>
  );
}

type NavItem = { label: string; href: string; external?: boolean };

const NAV_ITEMS: NavItem[] = [
  { label: "Features", href: "#features" },
  { label: "Surfaces", href: "#surfaces" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Docs", href: LINKS.docs, external: true },
  { label: "GitHub", href: LINKS.github, external: true },
];

function NavLinkList({ extra }: { extra?: NavItem[] }) {
  const items = extra ? [...NAV_ITEMS, ...extra] : NAV_ITEMS;
  return (
    <>
      {items.map((item) => (
        <a key={item.label} href={item.href} className="nav-link" {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}>
          <span>{item.label}</span>
          {item.external && <ArrowUpRight size={13} aria-hidden="true" />}
        </a>
      ))}
    </>
  );
}

export function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="Hermes Agent home">
          <span className="brand-mark"><HermesWingIcon /></span>
          <span>Hermes Agent</span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <NavLinkList />
        </nav>
        <div className="nav-actions">
          <div className="edition-picker" role="radiogroup" aria-label="Print edition" data-edition-group="desktop" data-testid="edition-picker">
            {PRINT_EDITIONS.map((ed, idx) => (
              <button
                key={ed.id}
                type="button"
                role="radio"
                aria-checked={idx === 0}
                tabIndex={idx === 0 ? 0 : -1}
                className={`edition-dot swatch-${ed.id}${idx === 0 ? " active" : ""}`}
                data-edition-btn={ed.id}
                data-testid={`edition-${ed.id}`}
                aria-label={`${ed.label} print edition`}
                title={ed.label}
              />
            ))}
          </div>
          <button type="button" className="theme-toggle" data-testid="theme-toggle" aria-label="Switch to dark mode" title="Switch to dark mode">
            <span className="theme-icon-sun" aria-hidden="true"><Sun size={16} /></span>
            <span className="theme-icon-moon" aria-hidden="true"><Moon size={16} /></span>
          </button>
          <a href={LINKS.portal} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm nav-portal-link">Nous Portal</a>
          <a href={LINKS.launch} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
            <span className="nav-cta-long">Launch Hermes Web</span>
            <span className="nav-cta-short">Open Web</span>
          </a>
          <button type="button" className="mobile-menu-btn" data-mobile-menu-btn aria-label="Open navigation menu" aria-expanded={false}>
            <span className="menu-icon-open" aria-hidden="true"><Menu size={18} /></span>
            <span className="menu-icon-close" aria-hidden="true"><X size={18} /></span>
          </button>
        </div>
      </div>
      <div className="mobile-drawer" data-mobile-drawer>
        <div className="mobile-edition-row">
          <span className="mobile-edition-label">Print Edition</span>
          <div className="mobile-edition-grid" role="radiogroup" aria-label="Print edition" data-edition-group="mobile">
            {PRINT_EDITIONS.map((ed, idx) => (
              <button
                key={ed.id}
                type="button"
                role="radio"
                aria-checked={idx === 0}
                tabIndex={idx === 0 ? 0 : -1}
                className={`mobile-edition-btn swatch-${ed.id}${idx === 0 ? " active" : ""}`}
                data-edition-btn={ed.id}
                data-testid={`mobile-edition-${ed.id}`}
                aria-label={`${ed.label} print edition`}
              >
                <span className="mobile-edition-swatch" aria-hidden="true" />
                <span>{ed.short}</span>
              </button>
            ))}
          </div>
        </div>
        <NavLinkList extra={[{ label: "Nous Portal", href: LINKS.portal, external: true }]} />
      </div>
      <div className="scroll-progress" aria-hidden="true"><div className="scroll-progress-bar" /></div>
    </header>
  );
}
