import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, ChevronUp, Terminal } from "lucide-react";
import { COMPARISON_ROWS, LINKS, PRICING_TIERS } from "../data/content";
import { PlateMarks } from "./ClassicalArt";

export function PricingSection() {
  const [showCompare, setShowCompare] = useState(false);

  return (
    <section className="section section-muted" id="pricing">
      <div className="container">
        <div className="section-header center">
          <span className="plate-folio">Plate III // Access &amp; Plans</span>
          <h2 className="section-title">Plan for every need</h2>
          <p className="section-subtitle">
            All paid tiers include Hermes Agent usage, access to 200+ cutting-edge models, hosted
            tools, and one managed cloud machine.
          </p>
        </div>

        <div className="pricing-art-plate">
          <PlateMarks />
          <img
            src="./assets/plate-celestial-pricing.webp"
            alt="Classical copperplate engraving of a celestial armillary sphere"
            width={960}
            height={421}
            loading="lazy"
            decoding="async"
            className="atelier-engraving pricing-engraving"
          />
          <div className="pricing-art-caption">
            <span>FIG. III // CELESTIAL COMPUTE ATLAS</span>
            <span>ALL PAID TIERS · 200+ MODELS</span>
          </div>
        </div>

        <div className="pricing-grid">
          {PRICING_TIERS.map((tier) => (
            <article key={tier.id} className={`price-card ${tier.featured ? "featured" : ""}`}>
              <div className="price-card-head">
                <div className="price-top">
                  <h3 className="price-name">{tier.name}</h3>
                  {tier.badge && <span className="popular-pill">{tier.badge}</span>}
                </div>

                <div className="price-figure" style={{ marginTop: 12 }}>
                  <span className="price-amount">{tier.price}</span>
                  <span className="price-cadence">{tier.cadence}</span>
                </div>

                <p className="price-for" style={{ marginTop: 8 }}>
                  {tier.bestFor}
                </p>

                <p className="price-allowance">{tier.usage}</p>
              </div>

              <a
                href={tier.ctaHref}
                target="_blank"
                rel="noreferrer"
                className={`btn ${tier.featured ? "btn-ivory" : "btn-secondary"}`}
                style={{ width: "100%" }}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <ul className="price-list">
                {tier.highlights.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="pricing-portal-note">
          Need live usage meters or pay-as-you-go top-ups?{" "}
          <a href={LINKS.portalPlans} target="_blank" rel="noreferrer">
            Current limits &amp; billing in Nous Portal ↗
          </a>
        </p>

        <div className="compare-toggle-wrap">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            data-testid="pricing-compare-toggle"
            aria-expanded={showCompare}
            onClick={() => setShowCompare((v) => !v)}
          >
            <span data-compare-label>{showCompare ? "Hide full plan comparison" : "Compare all plan specs"}</span>
            <span className="compare-chevron-up" hidden={!showCompare} style={{ display: "inline-flex" }} aria-hidden="true">
              <ChevronUp size={15} />
            </span>
            <span className="compare-chevron-down" hidden={showCompare} style={{ display: "inline-flex" }} aria-hidden="true">
              <ChevronDown size={15} />
            </span>
          </button>
        </div>

        <div className="compare-table-wrap" data-testid="pricing-compare-table" hidden={!showCompare}>
          <table className="compare-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Free</th>
                <th>Plus</th>
                <th>Super</th>
                <th>Ultra</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label}>
                  <td>
                    <strong>{row.label}</strong>
                  </td>
                  <td>{row.free}</td>
                  <td>{row.plus}</td>
                  <td>{row.super}</td>
                  <td>{row.ultra}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="oss-banner">
          <div className="oss-banner-copy">
            <h3>Prefer to run it yourself? Free, MIT-licensed software</h3>
            <p>
              You cover any model API keys or $5 VPS hosting you choose — zero vendor lock-in and full
              source code on GitHub.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <Terminal size={16} aria-hidden="true" />
              <span>Self-Host via GitHub</span>
            </a>
            <a href={LINKS.docs} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <span>Self-Host Docs</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
