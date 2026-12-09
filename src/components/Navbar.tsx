import { useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { LINKS } from "../data/content";

export function HermesWingIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.5 18.5C7 12.2 12.4 7.2 21 5.2c-2.3 3-4.9 4.9-7.9 5.9 2.9-.1 5.3-.6 7.3-1.6-2 2.8-4.7 4.6-8.4 5.4 2.3.1 4.3-.2 6-.9-2.2 2.5-5.7 4.1-10.7 4.5H4.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface NavbarProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Features", href: "#features", external: false },
    { label: "Surfaces", href: "#surfaces", external: false },
    { label: "Pricing", href: "#pricing", external: false },
    { label: "FAQ", href: "#faq", external: false },
    { label: "Docs", href: LINKS.docs, external: true },
    { label: "GitHub", href: LINKS.github, external: true },
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="Hermes Agent home">
          <span className="brand-mark">
            <HermesWingIcon size={18} />
          </span>
          <span>Hermes Agent</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link"
              {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <span>{item.label}</span>
              {item.external && <ArrowUpRight size={13} aria-hidden="true" />}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            data-testid="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            <span className="theme-icon-sun" aria-hidden="true">
              <Sun size={16} />
            </span>
            <span className="theme-icon-moon" aria-hidden="true">
              <Moon size={16} />
            </span>
          </button>

          <a href={LINKS.portal} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm nav-portal-link">
            Nous Portal
          </a>

          <a href={LINKS.launch} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
            <span className="nav-cta-long">Launch Hermes Web</span>
            <span className="nav-cta-short">Open Web</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            data-mobile-menu-btn
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="menu-icon-open" aria-hidden="true">
              <Menu size={18} />
            </span>
            <span className="menu-icon-close" aria-hidden="true">
              <X size={18} />
            </span>
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? "open" : ""}`} data-mobile-drawer>
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
            {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            <span>{item.label}</span>
            {item.external && <ArrowUpRight size={13} aria-hidden="true" />}
          </a>
        ))}
        <a
          href={LINKS.portal}
          target="_blank"
          rel="noreferrer"
          className="nav-link"
          onClick={() => setMenuOpen(false)}
        >
          Nous Portal
        </a>
      </div>

      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress-bar" />
      </div>
    </header>
  );
}
