import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, Check, CheckCircle2, Clock, Copy, FileText,
  Laptop, Layers, Lock, Mail, MessageSquare, Monitor, Moon, Plug, Search, Sparkles, Sun,
} from "lucide-react";
import { CLI_INSTALL_CMD, DEMO_SCENARIOS, INTEGRATIONS, LINKS, PRINT_EDITIONS } from "../data/content";
import { HeroStarburstSvg, PlateMarks } from "./ClassicalArt";

const STAGE_TABS = [
  { id: "demo", icon: Sparkles, long: "Interactive Demo", short: "Demo" },
  { id: "light", icon: Sun, long: "Screenshots · Light", short: "Light UI" },
  { id: "dark", icon: Moon, long: "Screenshots · Dark", short: "Dark UI" },
] as const;

const RAIL_ICONS = [
  { icon: MessageSquare, title: "Chat", active: true },
  { icon: Bot, title: "Agents" },
  { icon: Layers, title: "Workspaces" },
  { icon: Plug, title: "Tools" },
  { icon: FileText, title: "Memory & Skills" },
  { icon: Clock, title: "Schedules" },
];

export function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <HeroStarburstSvg />
        <div className="hero-engraving-wrap" aria-hidden="true">
          <img src="/assets/plate-hero-atelier.webp" alt="" width={1160} height={509} fetchPriority="high" decoding="async" aria-hidden="true" className="atelier-engraving hero-engraving" />
        </div>
        <span className="hero-margin-note left" aria-hidden="true">FOLIO 00 // NOUS ARCHIVE</span>
        <span className="hero-margin-note right" data-edition-margin-note aria-hidden="true">{PRINT_EDITIONS[0].marginNote}</span>

        <div className="container hero-inner">
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="hero-pill">
            <span className="hero-pill-badge">MIT Open Source</span>
            <span className="hero-pill-sep" aria-hidden="true">·</span>
            <span>Explore on GitHub</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <h1 className="hero-title">
            <span className="hero-title-line">The Agent That</span>
            <em className="hero-title-accent">Grows With You</em>
          </h1>

          <p className="hero-sub">
            A self-improving autonomous agent with persistent memory, procedural skills, and a
            unified gateway across web, desktop, terminal, and your chat apps.
          </p>

          <div className="hero-ctas">
            <a href={LINKS.launch} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">
              <span>Launch Hermes Web</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#surfaces" className="btn btn-secondary btn-lg">
              <Laptop size={17} aria-hidden="true" />
              <span>Run Locally (Desktop &amp; CLI)</span>
            </a>
          </div>

          <div className="hero-cli-bar">
            <span className="hero-cli-tag">CLI · macOS / Linux</span>
            <code title={CLI_INSTALL_CMD}>{CLI_INSTALL_CMD}</code>
            <a href={LINKS.docs} target="_blank" rel="noreferrer" className="hero-cli-link"><span>Docs</span><ArrowUpRight size={12} aria-hidden="true" /></a>
            <button type="button" className="copy-chip" data-copy-text={CLI_INSTALL_CMD} aria-label="Copy CLI install command">
              <Copy size={13} aria-hidden="true" />
              <span>Copy</span>
            </button>
          </div>

          <a href="#surfaces" className="hero-cli-mobile-link" data-testid="hero-cli-mobile-link">
            <span>Desktop &amp; CLI setup</span>
            <ArrowDown size={15} aria-hidden="true" />
          </a>

          <div className="hero-stage-wrap">
            <div className="stage-folio-bar">
              <span>Plate 00 // Live Workspace Specimen</span>
              <span data-edition-folio>{PRINT_EDITIONS[0].folio}</span>
            </div>
            <div className="stage-toolbar">
              <div className="segmented" role="tablist" aria-label="Workspace preview mode">
                {STAGE_TABS.map(({ id, icon: Icon, long, short }) => (
                  <button key={id} id={`stage-tab-${id}`} type="button" role="tab" aria-selected={id === "demo"} aria-controls={`stage-panel-${id}`} tabIndex={id === "demo" ? 0 : -1} className={`segmented-btn ${id === "demo" ? "active" : ""}`} data-testid={`stage-tab-${id}`} data-stage-tab={id}>
                    <Icon size={14} aria-hidden="true" />
                    <span className="tab-long">{long}</span>
                    <span className="tab-short">{short}</span>
                  </button>
                ))}
              </div>
              <span className="stage-caption" data-testid="stage-caption">Pick a session or quick action to preview Hermes in action</span>
            </div>

            <div className="stage-mat">
              <PlateMarks />
              <div className="stage-window">
                <div className="stage-chrome">
                  <div className="traffic-lights" aria-hidden="true"><span className="tl-red" /><span className="tl-amber" /><span className="tl-green" /></div>
                  <div className="chrome-url mono"><Lock size={11} aria-hidden="true" /><span>hermesagent.com/app</span></div>
                  <span className="stage-chrome-status"><span className="stage-chrome-dot" aria-hidden="true" /><span>Cloud Active</span></span>
                </div>

                <div id="stage-panel-demo" role="tabpanel" aria-labelledby="stage-tab-demo" className="demo-workspace" data-stage-panel="demo">
                  <aside className="demo-rail" aria-label="Agent navigation rail">
                    {RAIL_ICONS.map(({ icon: Icon, title, active }) => (
                      <span key={title} className={`demo-rail-btn ${active ? "active" : ""}`} title={title}><Icon size={16} /></span>
                    ))}
                  </aside>

                  <aside className="demo-sidebar" aria-label="Sessions column">
                    <div className="demo-sidebar-head">
                      <div><strong>Hermes Agent</strong><span className="demo-sidebar-sub">// NOUS RESEARCH</span></div>
                      <Search size={15} color="var(--fg-muted)" aria-hidden="true" />
                    </div>
                    <div className="demo-session-list">
                      {(["Pinned", "Agents"] as const).map((group) => (
                        <div key={group} style={{ display: "contents" }}>
                          <span className="demo-group-label">{group}</span>
                          {DEMO_SCENARIOS.filter((s) => s.group === group).map((item) => (
                            <button key={item.id} type="button" aria-pressed={item.id === "inbox"} data-scenario-id={item.id} className={`demo-session-item ${item.id === "inbox" ? "active" : ""}`}>
                              <span className="demo-session-name"><span className="demo-dot" /><span>{item.label}</span></span>
                              <span className="demo-session-time">{item.statusTag}</span>
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  </aside>

                  {DEMO_SCENARIOS.map((sc) => (
                    <div key={sc.id} className="demo-main" data-scenario-panel={sc.id} hidden={sc.id !== "inbox"}>
                      <div className="demo-thread">
                        <div className="demo-user-row">
                          <div className="demo-user-bubble">{sc.userPrompt}</div>
                          <span className="demo-meta-time">{sc.timestamp}</span>
                        </div>
                        <div className="demo-tool-pill"><CheckCircle2 size={14} color="var(--success)" aria-hidden="true" /><span>{sc.toolSummary}</span></div>
                        <p className="demo-lead">{sc.assistantLead}</p>
                        <div className="demo-data-card">
                          <div className="demo-data-head">
                            <div className="demo-data-title"><Mail size={16} color="var(--accent)" aria-hidden="true" /><div><b>{sc.cardTitle}</b><span>{sc.cardMeta}</span></div></div>
                            <Monitor size={15} color="var(--fg-muted)" aria-hidden="true" />
                          </div>
                          <div className="demo-data-rows">
                            {sc.rows.map((r) => (
                              <div key={r.who} className={`demo-data-row ${r.highlight ? "highlight" : ""}`}>
                                <strong>{r.who}</strong>
                                <span className="demo-data-time">{r.time}</span>
                                <span className="demo-data-summary">{r.summary}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <p className="demo-lead" style={{ fontSize: 13.5, color: "var(--fg-secondary)" }}>{sc.followUpQuestion}</p>
                        <div className="demo-actions-list">
                          {sc.quickActions.map((act) => (
                            <button key={act.id} type="button" aria-pressed={false} data-action-id={act.id} className="demo-action-chip">
                              <span className="demo-action-num">{act.id}</span><span>{act.label}</span>
                            </button>
                          ))}
                        </div>
                        {sc.quickActions.map((act) => (
                          <div key={act.id} className="demo-response-note" role="status" data-action-response={act.id} hidden>
                            <Check size={15} color="var(--success)" aria-hidden="true" /><span>{act.response}</span>
                          </div>
                        ))}
                      </div>
                      <div className="demo-composer">
                        <div className="demo-composer-left"><span>{sc.composerPlaceholder}…</span></div>
                        <div className="demo-composer-right"><span className="demo-model-tag">{sc.modelName}</span><span className="demo-send-pill">Send</span></div>
                      </div>
                    </div>
                  ))}
                </div>

                {(["light", "dark"] as const).map((mode) => (
                  <img key={mode} id={`stage-panel-${mode}`} role="tabpanel" aria-labelledby={`stage-tab-${mode}`} src={`/assets/hero-app-${mode}.webp`} alt={`Hermes Agent ${mode} mode workspace`} width={1200} height={866} loading="lazy" decoding="async" className="stage-screenshot" data-stage-panel={mode} hidden />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ecosystem-marquee" aria-label="Supported platforms and backends">
        <div className="container"><p className="ecosystem-label">One agent, one memory — connected across your stack</p></div>
        <div className="marquee-viewport">
          <div className="marquee-track">
            {[false, true].map((dup) => (
              <div key={String(dup)} className={`marquee-group ${dup ? "marquee-group-dup" : ""}`} aria-hidden={dup || undefined}>
                {INTEGRATIONS.map((name) => (
                  <span key={name} className="marquee-item"><span>{name}</span><span className="marquee-sep" aria-hidden="true">✦</span></span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
