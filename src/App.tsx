import { ArrowUpRight } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FeaturesBento } from "./components/FeaturesBento";
import { SurfacesSection } from "./components/SurfacesSection";
import { PricingSection } from "./components/PricingSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";

export function App() {
  return (
    <div className="site-shell">
      <div className="unofficial-banner" role="note" data-testid="unofficial-banner">
        <div className="container unofficial-banner-inner">
          <span className="unofficial-badge">Unofficial Site</span>
          <span className="unofficial-copy-long">
            Independent UI/UX redesign concept — not affiliated with Hermes Agent or Nous Research.
          </span>
          <span className="unofficial-copy-short">Concept redesign · not official.</span>
          <a className="unofficial-link" href="https://hermesagent.com/" target="_blank" rel="noreferrer">
            <span className="unofficial-copy-long">Visit official hermesagent.com</span>
            <span className="unofficial-copy-short">hermesagent.com</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
      <Navbar />
      <main>
        <Hero />
        <FeaturesBento />
        <SurfacesSection />
        <PricingSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
