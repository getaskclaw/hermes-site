import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { LINKS, PRINT_EDITIONS } from "../data/content";

export function HermesWingIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 18.5C7 12.2 12.4 7.2 21 5.2c-2.3 3-4.9 4.9-7.9 5.9 2.9-.1 5.3-.6 7.3-1.6-2 2.8-4.7 4.6-8.4 5.4 2.3.1 4.3-.2 6-.9-2.2 2.5-5.7 4.1-10.7 4.5H4.5Z" fill="currentColor" />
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
          <span className="brand-mark"><HermesWingIcon size={18} /></span>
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
