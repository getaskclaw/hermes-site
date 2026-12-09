import { useState } from "react";
import { ArrowUpRight, Check, Cloud, Copy, Download, Laptop, Terminal } from "lucide-react";
import { CLI_INSTALL_CMD, LINKS } from "../data/content";
import { PlateMarks } from "./ClassicalArt";

type SurfaceId = "web" | "desktop" | "cli";

interface SurfacesSectionProps {
  theme: "light" | "dark";
}

export function SurfacesSection({ theme }: SurfacesSectionProps) {
  const [active, setActive] = useState<SurfaceId>("web");
  const [copied, setCopied] = useState(false);

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(CLI_INSTALL_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section className="section section-klein-chamber" id="surfaces">
      <div className="chamber-grid" aria-hidden="true" />
      <div className="container">
        <div className="section-header">
          <span className="plate-folio">Plate II // Deployment Surfaces</span>
          <h2 className="section-title">Hermes Agent In Any Surface</h2>
          <p className="section-subtitle">
            Access the exact same agent, memories, and scheduled tasks from the browser, native desktop,
            terminal, or mobile messaging.
          </p>
        </div>

        <div className="surfaces-split">
          <div className="surface-list" role="tablist" aria-label="Hermes surfaces">
            <button
              type="button"
              role="tab"
              aria-selected={active === "web"}
              className={`surface-tab-card ${active === "web" ? "active" : ""}`}
              data-testid="surface-tab-web"
              onClick={() => setActive("web")}
            >
              <div className="surface-tab-head">
                <span className="surface-tab-title">
                  <span className="surface-num">01</span>
                  <Cloud size={18} color="var(--accent)" aria-hidden="true" />
                  <span>Hermes Web</span>
                </span>
                <span className="surface-badge">Recommended · Nous Cloud</span>
              </div>
              <p className="surface-tab-desc">
                An always-on Hermes in the cloud. Keeps running when your laptop is closed, reachable from
                your phone, browser, or connected chat apps.
              </p>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={active === "desktop"}
              className={`surface-tab-card ${active === "desktop" ? "active" : ""}`}
              data-testid="surface-tab-desktop"
              onClick={() => setActive("desktop")}
            >
              <div className="surface-tab-head">
                <span className="surface-tab-title">
                  <span className="surface-num">02</span>
                  <Laptop size={18} color="var(--accent)" aria-hidden="true" />
                  <span>Hermes Desktop</span>
                </span>
                <span className="surface-badge">Your Machine · macOS / Win / Linux</span>
              </div>
              <p className="surface-tab-desc">
                Run Hermes natively on your own machine with a clean local workspace. Ideal when your
                projects, keys, and data stay local.
              </p>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={active === "cli"}
              className={`surface-tab-card ${active === "cli" ? "active" : ""}`}
              data-testid="surface-tab-cli"
              onClick={() => setActive("cli")}
            >
              <div className="surface-tab-head">
                <span className="surface-tab-title">
                  <span className="surface-num">03</span>
                  <Terminal size={18} color="var(--accent)" aria-hidden="true" />
                  <span>Hermes CLI</span>
                </span>
                <span className="surface-badge">Terminal or $5 VPS · SSH</span>
              </div>
              <p className="surface-tab-desc">
                Built for engineers who live in the terminal. Pipe inputs, automate SSH workflows, or run a
                lightweight daemon on any $5 VPS.
              </p>
            </button>
          </div>

          <div className="surface-preview-stage">
            <PlateMarks />
            <div data-surface-panel="web" hidden={active !== "web"} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18, height: "100%" }}>
              <div className="surface-stage-meta">
                <span className="surface-stage-label">// Cloud · No installation required</span>
                <a href={LINKS.launch} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                  <span>Launch Hermes Agent</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="surface-stage-card">
                <strong style={{ fontSize: 16 }}>Managed Cloud Machine in ~60 seconds</strong>
                <p style={{ margin: 0, fontSize: 14, color: "var(--fg-secondary)" }}>
                  Dedicated cloud container with persistent disk, hosted web search, vision, speech, and
                  browser automation ready out of the box.
                </p>
                <div className="surface-metric-grid">
                  <div className="surface-metric">
                    <b>Runs Cloud-Side</b>
                    <span>Jobs run with laptop closed</span>
                  </div>
                  <div className="surface-metric">
                    <b>6+ Gateways</b>
                    <span>Telegram, Slack, Discord</span>
                  </div>
                  <div className="surface-metric">
                    <b>Fast Resume</b>
                    <span>Preserved when paused</span>
                  </div>
                </div>
              </div>

              <img
                src={theme === "dark" ? "./assets/hero-app-dark.webp" : "./assets/hero-app-light.webp"}
                data-light-src="./assets/hero-app-light.webp"
                data-dark-src="./assets/hero-app-dark.webp"
                alt={`Hermes Web ${theme} theme preview`}
                width={1200}
                height={866}
                loading="lazy"
                decoding="async"
                data-testid="surfaces-web-img"
                style={{
                  borderRadius: 12,
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              />
            </div>

            <div data-surface-panel="desktop" hidden={active !== "desktop"} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18, height: "100%" }}>
              <div className="surface-stage-meta">
                <span className="surface-stage-label">// Native App · Local First</span>
                <a href={LINKS.desktopDownload} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                  <Download size={14} aria-hidden="true" />
                  <span>Download Desktop App</span>
                </a>
              </div>

              <div className="surface-stage-card">
                <strong style={{ fontSize: 16 }}>Pick your platform installer</strong>
                <div className="surface-metric-grid">
                  <div className="surface-metric">
                    <b>macOS</b>
                    <span>Apple Silicon &amp; Intel (.dmg)</span>
                  </div>
                  <div className="surface-metric">
                    <b>Windows</b>
                    <span>x64 &amp; ARM64 installer</span>
                  </div>
                  <div className="surface-metric">
                    <b>Linux</b>
                    <span className="mono">hermes desktop</span>
                  </div>
                </div>
              </div>

              <img
                src="./assets/hero-app-dark.webp"
                alt="Hermes Desktop dark theme preview"
                width={1200}
                height={866}
                loading="lazy"
                decoding="async"
                style={{
                  borderRadius: 12,
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              />
            </div>

            <div data-surface-panel="cli" hidden={active !== "cli"} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18, height: "100%" }}>
              <div className="surface-stage-meta">
                <span className="surface-stage-label">// macOS &amp; Linux · MIT License</span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  data-copy-text={CLI_INSTALL_CMD}
                  onClick={() => void copyCommand()}
                >
                  {copied ? <Check size={14} color="var(--success)" /> : <Copy size={14} />}
                  <span>{copied ? "Copied!" : "Copy install script"}</span>
                </button>
              </div>

              <div className="terminal-box">
                <div className="terminal-top">
                  <span className="mono">zsh — hermes-cli</span>
                  <span>MIT Open Source</span>
                </div>
                <div className="terminal-body mono">
                  <div>
                    <span className="terminal-prompt">$</span> {CLI_INSTALL_CMD}
                  </div>
                  <div className="terminal-dim">✓ Installed hermes-agent v2026.12 to ~/.hermes</div>
                  <div style={{ marginTop: 10 }}>
                    <span className="terminal-prompt">$</span> hermes chat &quot;Audit cron logs and open a PR&quot;
                  </div>
                  <div className="terminal-ok">● Connected persistent memory (41 entries) &amp; Docker sandbox</div>
                  <div className="terminal-dim">● Created skill skills/cron-log-triage.md</div>
                </div>
              </div>

              <div className="surface-metric-grid">
                <div className="surface-metric">
                  <b>Any Provider</b>
                  <span>OpenAI, Anthropic, Local</span>
                </div>
                <div className="surface-metric">
                  <b>Daemon Mode</b>
                  <span className="mono">hermes gateway</span>
                </div>
                <div className="surface-metric">
                  <b>$5 VPS Ready</b>
                  <span>Minimal RAM footprint</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
