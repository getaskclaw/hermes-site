import { ArrowRight, Github } from "lucide-react";
import { LINKS } from "../data/content";
import { ClosingRaysSvg } from "./ClassicalArt";
import { HermesWingIcon } from "./Navbar";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="closing-cta">
          <img
            src="./assets/plate-closing-wings.webp"
            alt=""
            width={800}
            height={450}
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className="closing-engraving engraving-on-dark"
          />
          <ClosingRaysSvg />
          <div>
            <span className="closing-folio">COLOPHON // BEGIN NOW</span>
            <h2>
              Ready for an agent that <em>grows with you</em>?
            </h2>
            <p>Start in the browser in 60 seconds, install Hermes Desktop, or self-host for free.</p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href={LINKS.launch} target="_blank" rel="noreferrer" className="btn btn-ivory btn-lg">
              <span>Launch Hermes Web</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn btn-klein-ghost btn-lg">
              <Github size={17} aria-hidden="true" />
              <span>Star on GitHub</span>
            </a>
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <a href="#top" className="brand">
              <span className="brand-mark">
                <HermesWingIcon size={18} />
              </span>
              <span>Hermes Agent</span>
            </a>
            <p className="footer-brand-desc">
              The Internet&apos;s Own AI — open-source autonomous agent by Nous Research.
            </p>
          </div>

          <div className="footer-col">
            <h4>Research</h4>
            <ul>
              <li><a href={LINKS.nous} target="_blank" rel="noreferrer">Nous Research</a></li>
              <li><a href={LINKS.releases} target="_blank" rel="noreferrer">Releases</a></li>
              <li><a href={LINKS.careers} target="_blank" rel="noreferrer">Careers</a></li>
              <li><a href={LINKS.blog} target="_blank" rel="noreferrer">Blog</a></li>
              <li><a href={LINKS.shop} target="_blank" rel="noreferrer">Shop</a></li>
              <li><a href={LINKS.contact} target="_blank" rel="noreferrer">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Products</h4>
            <ul>
              <li><a href="#top">Hermes Agent</a></li>
              <li><a href={LINKS.business} target="_blank" rel="noreferrer">Business</a></li>
              <li><a href={LINKS.compare} target="_blank" rel="noreferrer">Compare</a></li>
              <li><a href="#surfaces">Via Terminal</a></li>
              <li><a href="#surfaces">Mac / Windows / Linux</a></li>
              <li><a href={LINKS.cloud} target="_blank" rel="noreferrer">In the Cloud</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><a href={LINKS.docs} target="_blank" rel="noreferrer">Documentation</a></li>
              <li><a href={LINKS.discord} target="_blank" rel="noreferrer">Discord</a></li>
              <li><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href={LINKS.x} target="_blank" rel="noreferrer">X / Twitter</a></li>
              <li><a href={LINKS.youtube} target="_blank" rel="noreferrer">YouTube</a></li>
              <li><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><a href={LINKS.portal} target="_blank" rel="noreferrer">Nous Portal</a></li>
              <li><a href={LINKS.portal} target="_blank" rel="noreferrer">Create Account</a></li>
              <li><a href={LINKS.launch} target="_blank" rel="noreferrer">Sign In</a></li>
              <li><a href={LINKS.portalPlans} target="_blank" rel="noreferrer">Plans</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            Unofficial community UI/UX redesign concept · Not affiliated with Nous Research · Official site:{" "}
            <a className="unofficial-link" href="https://hermesagent.com/" target="_blank" rel="noreferrer">
              hermesagent.com
            </a>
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
