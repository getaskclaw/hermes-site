import { ArrowUpRight, Cloud, Copy, Download, Laptop, Terminal } from "lucide-react";
import { CLI_INSTALL_CMD, LINKS } from "../data/content";
import { PlateMarks } from "./ClassicalArt";

const SURFACES = [
  { id: "web", num: "01", icon: Cloud, title: "Hermes Web", badge: "Recommended · Nous Cloud", desc: "An always-on Hermes in the cloud. Keeps running when your laptop is closed, reachable from your phone, browser, or connected chat apps." },
  { id: "desktop", num: "02", icon: Laptop, title: "Hermes Desktop", badge: "Your Machine · macOS / Win / Linux", desc: "Run Hermes natively on your own machine with a clean local workspace. Ideal when your projects, keys, and data stay local." },
  { id: "cli", num: "03", icon: Terminal, title: "Hermes CLI", badge: "Terminal or $5 VPS · SSH", desc: "Built for engineers who live in the terminal. Pipe inputs, automate SSH workflows, or run a lightweight daemon on any $5 VPS." },
] as const;

function MetricGrid({ items }: { items: [string, string, boolean?][] }) {
  return (
    <div className="surface-metric-grid">
      {items.map(([title, sub, mono]) => (
        <div key={title} className="surface-metric"><b>{title}</b><span className={mono ? "mono" : undefined}>{sub}</span></div>
      ))}
    </div>
  );
}

export function SurfacesSection() {
  return (
    <section className="section section-klein-chamber" id="surfaces">
      <div className="chamber-grid" aria-hidden="true" />
      <div className="container">
        <div className="section-header">
          <span className="plate-folio">Plate II // Deployment Surfaces</span>
          <h2 className="section-title">Hermes Agent In Any Surface</h2>
          <p className="section-subtitle">
            Access the exact same agent, memories, and scheduled tasks from the browser, native desktop, terminal, or mobile messaging.
          </p>
        </div>

        <div className="surfaces-split">
          <div className="surface-list" role="tablist" aria-label="Hermes surfaces">
            {SURFACES.map(({ id, num, icon: Icon, title, badge, desc }) => (
              <button key={id} id={`surface-tab-${id}`} type="button" role="tab" aria-selected={id === "web"} aria-controls={`surface-panel-${id}`} tabIndex={id === "web" ? 0 : -1} className={`surface-tab-card ${id === "web" ? "active" : ""}`} data-testid={`surface-tab-${id}`}>
                <div className="surface-tab-head">
                  <span className="surface-tab-title"><span className="surface-num">{num}</span><Icon size={18} color="var(--accent)" aria-hidden="true" /><span>{title}</span></span>
                  <span className="surface-badge">{badge}</span>
                </div>
                <p className="surface-tab-desc">{desc}</p>
              </button>
            ))}
          </div>

          <div className="surface-preview-stage">
            <PlateMarks />
            <div id="surface-panel-web" role="tabpanel" aria-labelledby="surface-tab-web" className="surface-panel" data-surface-panel="web">
              <div className="surface-stage-meta">
                <span className="surface-stage-label">// Cloud · No installation required</span>
                <a href={LINKS.launch} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm"><span>Launch Hermes Agent</span><ArrowUpRight size={14} aria-hidden="true" /></a>
              </div>
              <div className="surface-stage-card">
                <strong style={{ fontSize: 16 }}>Managed Cloud Machine in ~60 seconds</strong>
                <p style={{ margin: 0, fontSize: 14, color: "var(--fg-secondary)" }}>Dedicated cloud container with persistent disk, hosted web search, vision, speech, and browser automation ready out of the box.</p>
                <MetricGrid items={[["Runs Cloud-Side", "Jobs run with laptop closed"], ["6+ Gateways", "Telegram, Slack, Discord"], ["Fast Resume", "Preserved when paused"]]} />
              </div>
              <img src="/assets/hero-app-light.webp" data-light-src="/assets/hero-app-light.webp" data-dark-src="/assets/hero-app-dark.webp" alt="Hermes Web light theme preview" width={1200} height={866} loading="lazy" decoding="async" data-testid="surfaces-web-img" className="surface-preview-img" />
            </div>

            <div id="surface-panel-desktop" role="tabpanel" aria-labelledby="surface-tab-desktop" className="surface-panel" data-surface-panel="desktop" hidden>
              <div className="surface-stage-meta">
                <span className="surface-stage-label">// Native App · Local First</span>
                <a href={LINKS.desktopDownload} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm"><Download size={14} aria-hidden="true" /><span>Download Desktop App</span></a>
              </div>
              <div className="surface-stage-card">
                <strong style={{ fontSize: 16 }}>Pick your platform installer</strong>
                <MetricGrid items={[["macOS", "Apple Silicon & Intel (.dmg)"], ["Windows", "x64 & ARM64 installer"], ["Linux", "hermes desktop", true]]} />
              </div>
              <img src="/assets/hero-app-dark.webp" alt="Hermes Desktop dark theme preview" width={1200} height={866} loading="lazy" decoding="async" className="surface-preview-img" />
            </div>

            <div id="surface-panel-cli" role="tabpanel" aria-labelledby="surface-tab-cli" className="surface-panel" data-surface-panel="cli" hidden>
              <div className="surface-stage-meta">
                <span className="surface-stage-label">// macOS &amp; Linux · MIT License</span>
                <button type="button" className="btn btn-secondary btn-sm" data-copy-text={CLI_INSTALL_CMD}><Copy size={14} aria-hidden="true" /><span>Copy install script</span></button>
              </div>
              <div className="terminal-box">
                <div className="terminal-top"><span className="mono">zsh — hermes-cli</span><span>MIT Open Source</span></div>
                <div className="terminal-body mono">
                  <div><span className="terminal-prompt">$</span> {CLI_INSTALL_CMD}</div>
                  <div className="terminal-dim">✓ Installed hermes-agent v2026.12 to ~/.hermes</div>
                  <div style={{ marginTop: 10 }}><span className="terminal-prompt">$</span> hermes chat &quot;Audit cron logs and open a PR&quot;</div>
                  <div className="terminal-ok">● Connected persistent memory (41 entries) &amp; Docker sandbox</div>
                  <div className="terminal-dim">● Created skill skills/cron-log-triage.md</div>
                </div>
              </div>
              <MetricGrid items={[["Any Provider", "OpenAI, Anthropic, Local"], ["Daemon Mode", "hermes gateway", true], ["$5 VPS Ready", "Minimal RAM footprint"]]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
