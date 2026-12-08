import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FileText,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  Monitor,
  Moon,
  Plug,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import { CLI_INSTALL_CMD, DEMO_SCENARIOS, INTEGRATIONS, LINKS } from "../data/content";

type StageMode = "demo" | "light" | "dark";

export function Hero() {
  const [stageMode, setStageMode] = useState<StageMode>("demo");
  const [scenarioId, setScenarioId] = useState<string>(DEMO_SCENARIOS[0].id);
  const [selectedActionId, setSelectedActionId] = useState<string | null>(null);
  const [cliCopied, setCliCopied] = useState(false);

  const scenario = DEMO_SCENARIOS.find((s) => s.id === scenarioId) ?? DEMO_SCENARIOS[0];
  const selectedAction = scenario.quickActions.find((a) => a.id === selectedActionId) ?? null;

  const copyCli = async () => {
    try {
      await navigator.clipboard.writeText(CLI_INSTALL_CMD);
      setCliCopied(true);
      window.setTimeout(() => setCliCopied(false), 1800);
    } catch {
      setCliCopied(true);
      window.setTimeout(() => setCliCopied(false), 1800);
    }
  };

  return (
    <>
      <section className="hero" id="top">
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="container hero-inner">
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="hero-pill">
            <span className="hero-pill-badge">MIT Open Source</span>
            <span>Self-hosted or Cloud · 200+ Frontier Models</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>

          <h1 className="hero-title">
            The Agent That{" "}
            <span className="hero-title-accent">Grows With You</span>
          </h1>

          <p className="hero-sub">
            A self-improving autonomous agent with persistent memory, procedural skills, and a
            unified gateway across web, desktop, terminal, and your chat apps.
          </p>

          <div className="hero-ctas">
            <a href={LINKS.launch} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">
              <span>Launch Hermes Agent</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#surfaces" className="btn btn-secondary btn-lg">
              <Download size={17} aria-hidden="true" />
              <span>Install Hermes Desktop</span>
            </a>
          </div>

          <div className="hero-cli-bar">
            <code title={CLI_INSTALL_CMD}>{CLI_INSTALL_CMD}</code>
            <button
              type="button"
              className={`copy-chip ${cliCopied ? "copied" : ""}`}
              onClick={() => void copyCli()}
              aria-label="Copy install command"
            >
              {cliCopied ? <Check size={13} /> : <Copy size={13} />}
              <span>{cliCopied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <div className="hero-stage-wrap">
            <div className="stage-toolbar">
              <div className="segmented" role="tablist" aria-label="Workspace preview mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageMode === "demo"}
                  className={`segmented-btn ${stageMode === "demo" ? "active" : ""}`}
                  data-testid="stage-tab-demo"
                  onClick={() => setStageMode("demo")}
                >
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Interactive Demo</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageMode === "light"}
                  className={`segmented-btn ${stageMode === "light" ? "active" : ""}`}
                  data-testid="stage-tab-light"
                  onClick={() => setStageMode("light")}
                >
                  <Sun size={14} aria-hidden="true" />
                  <span>Light UI</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageMode === "dark"}
                  className={`segmented-btn ${stageMode === "dark" ? "active" : ""}`}
                  data-testid="stage-tab-dark"
                  onClick={() => setStageMode("dark")}
                >
                  <Moon size={14} aria-hidden="true" />
                  <span>Dark UI</span>
                </button>
              </div>
              <span className="stage-caption">
                {stageMode === "demo"
                  ? "Click a session on the left or choose a quick action below"
                  : "Actual Hermes Agent web workspace screenshot"}
              </span>
            </div>

            <div className="stage-window">
              <div className="stage-chrome">
                <div className="traffic-lights" aria-hidden="true">
                  <span className="tl-red" />
                  <span className="tl-amber" />
                  <span className="tl-green" />
                </div>
                <div className="chrome-url mono">
                  <Lock size={11} aria-hidden="true" />
                  <span>hermesagent.com/app</span>
                </div>
                <span style={{ width: 42 }} aria-hidden="true" />
              </div>

              {stageMode === "demo" && (
                <div className="demo-workspace">
                  <aside className="demo-rail" aria-label="Agent navigation rail">
                    <span className="demo-rail-btn active" title="Chat">
                      <MessageSquare size={16} />
                    </span>
                    <span className="demo-rail-btn" title="Agents">
                      <Bot size={16} />
                    </span>
                    <span className="demo-rail-btn" title="Workspaces">
                      <Layers size={16} />
                    </span>
                    <span className="demo-rail-btn" title="Tools">
                      <Plug size={16} />
                    </span>
                    <span className="demo-rail-btn" title="Memory & Skills">
                      <FileText size={16} />
                    </span>
                    <span className="demo-rail-btn" title="Schedules">
                      <Clock size={16} />
                    </span>
                  </aside>

                  <aside className="demo-sidebar" aria-label="Sessions column">
                    <div className="demo-sidebar-head">
                      <div>
                        <strong>Hermes Agent</strong>
                        <span className="demo-sidebar-sub">// NOUS RESEARCH</span>
                      </div>
                      <Search size={15} color="var(--fg-muted)" aria-hidden="true" />
                    </div>

                    <div className="demo-session-list">
                      <span className="demo-group-label">Pinned</span>
                      {DEMO_SCENARIOS.filter((s) => s.group === "Pinned").map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className={`demo-session-item ${item.id === scenario.id ? "active" : ""}`}
                          onClick={() => {
                            setScenarioId(item.id);
                            setSelectedActionId(null);
                          }}
                        >
                          <span className="demo-session-name">
                            <span className="demo-dot" />
                            <span>{item.label}</span>
                          </span>
                          <span className="demo-session-time">{item.statusTag}</span>
                        </button>
                      ))}

                      <span className="demo-group-label">Agents</span>
                      {DEMO_SCENARIOS.filter((s) => s.group === "Agents").map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className={`demo-session-item ${item.id === scenario.id ? "active" : ""}`}
                          onClick={() => {
                            setScenarioId(item.id);
                            setSelectedActionId(null);
                          }}
                        >
                          <span className="demo-session-name">
                            <span className="demo-dot" />
                            <span>{item.label}</span>
                          </span>
                          <span className="demo-session-time">{item.statusTag}</span>
                        </button>
                      ))}
                    </div>
                  </aside>

                  <div className="demo-main">
                    <div className="demo-thread">
                      <div className="demo-user-row">
                        <div className="demo-user-bubble">{scenario.userPrompt}</div>
                        <span className="demo-meta-time">{scenario.timestamp}</span>
                      </div>

                      <div className="demo-tool-pill">
                        <CheckCircle2 size={14} color="var(--success)" aria-hidden="true" />
                        <span>{scenario.toolSummary}</span>
                      </div>

                      <p className="demo-lead">{scenario.assistantLead}</p>

                      <div className="demo-data-card">
                        <div className="demo-data-head">
                          <div className="demo-data-title">
                            <Mail size={16} color="var(--accent)" aria-hidden="true" />
                            <div>
                              <b>{scenario.cardTitle}</b>
                              <span>{scenario.cardMeta}</span>
                            </div>
                          </div>
                          <Monitor size={15} color="var(--fg-muted)" aria-hidden="true" />
                        </div>
                        <div className="demo-data-rows">
                          {scenario.rows.map((r) => (
                            <div key={r.who} className={`demo-data-row ${r.highlight ? "highlight" : ""}`}>
                              <strong>{r.who}</strong>
                              <span className="demo-data-time">{r.time}</span>
                              <span className="demo-data-summary">{r.summary}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <p className="demo-lead" style={{ fontSize: 13.5, color: "var(--fg-secondary)" }}>
                        {scenario.followUpQuestion}
                      </p>

                      <div className="demo-actions-list">
                        {scenario.quickActions.map((act) => (
                          <button
                            key={act.id}
                            type="button"
                            className={`demo-action-chip ${selectedActionId === act.id ? "active" : ""}`}
                            onClick={() => setSelectedActionId(act.id)}
                          >
                            <span className="demo-action-num">{act.id}</span>
                            <span>{act.label}</span>
                          </button>
                        ))}
                      </div>

                      {selectedAction && (
                        <div className="demo-response-note" role="status">
                          <Check size={15} color="var(--success)" aria-hidden="true" />
                          <span>{selectedAction.response}</span>
                        </div>
                      )}
                    </div>

                    <div className="demo-composer">
                      <div className="demo-composer-left">
                        <span>{scenario.composerPlaceholder}…</span>
                      </div>
                      <div className="demo-composer-right">
                        <span className="demo-model-tag">{scenario.modelName}</span>
                        <span className="demo-send-pill">Send</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {stageMode === "light" && (
                <img
                  src="./assets/hero-app-light.webp"
                  alt="Hermes Agent light mode workspace"
                  className="stage-screenshot"
                />
              )}

              {stageMode === "dark" && (
                <img
                  src="./assets/hero-app-dark.webp"
                  alt="Hermes Agent dark mode workspace"
                  className="stage-screenshot"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="ecosystem-strip" aria-label="Supported platforms and backends">
        <div className="container">
          <p className="ecosystem-label">One agent, one memory — connected across your stack</p>
          <div className="ecosystem-pills">
            {INTEGRATIONS.map((name) => (
              <span key={name} className="ecosystem-pill">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
