import { ArrowRight, Github } from "lucide-react";
import { LINKS } from "../data/content";
import { ClosingRaysSvg } from "./ClassicalArt";
import { HermesWingIcon } from "./Navbar";

const FOOTER_COLS: { heading: string; links: [string, string, boolean?][] }[] = [
  { heading: "Research", links: [["Nous Research", LINKS.nous, true], ["Releases", LINKS.releases, true], ["Careers", LINKS.careers, true], ["Blog", LINKS.blog, true], ["Shop", LINKS.shop, true], ["Contact", LINKS.contact, true]] },
  { heading: "Products", links: [["Hermes Agent", "#top"], ["Business", LINKS.business, true], ["Compare", LINKS.compare, true], ["Via Terminal", "#surfaces"], ["Mac / Windows / Linux", "#surfaces"], ["In the Cloud", LINKS.cloud, true]] },
  { heading: "Resources", links: [["Documentation", LINKS.docs, true], ["Discord", LINKS.discord, true], ["GitHub", LINKS.github, true], ["X / Twitter", LINKS.x, true], ["YouTube", LINKS.youtube, true], ["LinkedIn", LINKS.linkedin, true]] },
  { heading: "Platform", links: [["Nous Portal", LINKS.portal, true], ["Create Account", LINKS.portal, true], ["Sign In", LINKS.launch, true], ["Plans", LINKS.portalPlans, true]] },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="closing-cta">
          <img src="./assets/plate-closing-wings.webp" alt="" width={800} height={450} loading="lazy" decoding="async" aria-hidden="true" className="closing-engraving engraving-on-dark" />
          <ClosingRaysSvg />
          <div>
            <span className="closing-folio">COLOPHON // BEGIN NOW</span>
            <h2>Ready for an agent that <em>grows with you</em>?</h2>
            <p>Start in the browser in 60 seconds, install Hermes Desktop, or self-host for free.</p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href={LINKS.launch} target="_blank" rel="noreferrer" className="btn btn-ivory btn-lg"><span>Launch Hermes Web</span><ArrowRight size={17} aria-hidden="true" /></a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn btn-klein-ghost btn-lg"><Github size={17} aria-hidden="true" /><span>Star on GitHub</span></a>
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <a href="#top" className="brand"><span className="brand-mark"><HermesWingIcon size={18} /></span><span>Hermes Agent</span></a>
            <p className="footer-brand-desc">The Internet&apos;s Own AI — open-source autonomous agent by Nous Research.</p>
          </div>
          {FOOTER_COLS.map((col) => (
            <div key={col.heading} className="footer-col">
              <h4>{col.heading}</h4>
              <ul>
                {col.links.map(([label, href, ext]) => (
                  <li key={label}><a href={href} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}>{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>
            Unofficial community UI/UX redesign concept · Not affiliated with Nous Research · Official site:{" "}
            <a className="unofficial-link" href="https://hermesagent.com/" target="_blank" rel="noreferrer">hermesagent.com</a>
          </span>
          <div className="footer-bottom-links">
            <a href={LINKS.terms} target="_blank" rel="noreferrer">Terms</a>
            <a href={LINKS.privacy} target="_blank" rel="noreferrer">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
