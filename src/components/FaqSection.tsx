import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { FAQS, LINKS } from "../data/content";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="section faq-section" id="faq">
      <div className="faq-watermark" aria-hidden="true">
        HERMES
      </div>
      <div className="container">
        <div className="faq-layout">
          <div className="faq-sticky">
            <span className="plate-folio">Plate IV // Compendium</span>
            <h2 className="section-title">Clear answers before you launch</h2>
            <p className="section-subtitle">
              Everything you need to know about subscriptions, pay-as-you-go credits, persistent
              memory, and self-hosting.
            </p>
            <div className="faq-links">
              <a href={LINKS.docs} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                <span>View Docs</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={LINKS.discord} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                <span>Join Discord</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? "open" : ""}`} data-faq-index={idx}>
                  <button
                    type="button"
                    className="faq-trigger"
                    data-testid={`faq-trigger-${idx}`}
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span className="faq-trigger-left">
                      <span className="faq-index">Q.0{idx + 1}</span>
                      <span>{item.q}</span>
                    </span>
                    <ChevronDown size={18} className="faq-chevron" aria-hidden="true" />
                  </button>
                  <div className="faq-answer-wrap">
                    <div className="faq-answer-inner">
                      <div className="faq-answer">{item.a}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
