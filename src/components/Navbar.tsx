import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { LINKS, PRINT_EDITIONS } from "../data/content";

export function HermesWingIcon({ size }: { size?: number }) {
  return (
    <svg width={size ?? "100%"} height={size ?? "100%"} viewBox="0 0 64 64" fill="none" style={{ display: "block" }} aria-hidden="true">
      <circle cx="32" cy="32" r="30.5" fill="var(--klein-plate-bg)" />
      <circle cx="32" cy="32" r="29.5" stroke="var(--chamber-foil)" strokeOpacity="0.58" strokeWidth="1.6" />
      <circle cx="32" cy="32" r="23.5" stroke="var(--chamber-foil)" strokeOpacity="0.24" strokeWidth="1" strokeDasharray="2.2 3.2" />
      <path fill="var(--klein-plate-fg)" d="M23.5 31.2 C20.4 24.4 14.8 19.6 7.4 18.8 C11.4 23.6 15.8 26.8 21.6 29.4 C16.2 28.0 11.4 25.8 8.0 23.6 C11.4 28.4 15.8 31.4 21.4 33.4 C16.8 33.0 12.8 31.8 9.8 30.0 C13.0 34.4 17.0 36.8 22.0 37.6 C18.4 38.0 15.2 37.3 12.8 36.0 C16.0 39.8 20.0 41.5 24.4 40.6 C22.8 37.6 22.5 34.4 23.5 31.2 Z" />
      <path fill="var(--klein-plate-fg)" d="M40.5 31.2 C43.6 24.4 49.2 19.6 56.6 18.8 C52.6 23.6 48.2 26.8 42.4 29.4 C47.8 28.0 52.6 25.8 56.0 23.6 C52.6 28.4 48.2 31.4 42.6 33.4 C47.2 33.0 51.2 31.8 54.2 30.0 C51.0 34.4 47.0 36.8 42.0 37.6 C45.6 38.0 48.8 37.3 51.2 36.0 C48.0 39.8 44.0 41.5 39.6 40.6 C41.2 37.6 41.5 34.4 40.5 31.2 Z" />
      <circle cx="32" cy="18.2" r="2.7" stroke="var(--chamber-foil)" strokeWidth="1.65" />
      <path d="M32 21V24.2" stroke="var(--chamber-foil)" strokeWidth="1.8" />
      <circle cx="32" cy="34.8" r="10.4" fill="var(--klein-plate-bg)" stroke="var(--klein-plate-fg)" strokeWidth="2" />
      <circle cx="32" cy="34.8" r="6.6" stroke="var(--chamber-foil)" strokeOpacity="0.72" strokeWidth="1.15" />
      <path d="M22.8 41.0 L30.8 33.6 L41.2 28.6 L33.2 36.0 Z" fill="var(--klein-plate-fg)" />
      <circle cx="32" cy="34.8" r="2.2" fill="var(--klein-plate-fg)" />
      <circle cx="32" cy="34.8" r="1.0" fill="var(--klein-plate-bg)" />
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
