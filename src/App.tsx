import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FeaturesBento } from "./components/FeaturesBento";
import { SurfacesSection } from "./components/SurfacesSection";
import { PricingSection } from "./components/PricingSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";

type Theme = "light" | "dark";

function readInitialTheme(): Theme {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
  }
  return "light";
}

export function App() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("hermes-site-theme", theme);
    } catch {
      /* ignore storage errors */
    }
  }, [theme]);

  useEffect(() => {
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()")) {
      return;
    }
    const bar = document.querySelector<HTMLElement>(".scroll-progress-bar");
    if (!bar) return;

    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let rafId = 0;
    const ro = new ResizeObserver(() => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    });
    ro.observe(document.documentElement);

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        bar.style.transform = `scaleX(${p.toFixed(4)})`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <div className="site-shell">
      <div className="unofficial-banner" role="note" data-testid="unofficial-banner">
        <div className="container unofficial-banner-inner">
          <span className="unofficial-badge">Unofficial Site</span>
          <span>
            This is an independent UI/UX redesign concept and is not the official Hermes Agent or Nous
            Research website.
          </span>
          <a className="unofficial-link" href="https://hermesagent.com/" target="_blank" rel="noreferrer">
            Visit official hermesagent.com ↗
          </a>
        </div>
      </div>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <FeaturesBento />
        <SurfacesSection theme={theme} />
        <PricingSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
