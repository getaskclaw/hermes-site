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
          <span>
            This is an independent UI/UX redesign concept and is not the official Hermes Agent or Nous Research website.
          </span>
          <a className="unofficial-link" href="https://hermesagent.com/" target="_blank" rel="noreferrer">
            <span>Visit official hermesagent.com</span>
            <ArrowUpRight size={13} aria-hidden="true" />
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
