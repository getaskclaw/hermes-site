import { useState } from "react";
import {
  AudioLines,
  Brain,
  CalendarClock,
  Check,
  Copy,
  Cpu,
  Eye,
  Globe,
  Layers,
  MessageCircle,
  Search,
  Shield,
  Sparkles,
} from "lucide-react";
import { SANDBOX_BACKENDS } from "../data/content";

const GATEWAY_CHANNELS = [
  { id: "telegram", name: "Telegram", route: "bot@hermes · thread #kyoto synced 4s ago" },
  { id: "discord", name: "Discord", route: "#ops-guild · thread #nightly-audit synced 1m ago" },
  { id: "slack", name: "Slack", route: "#eng-briefings · DM stream bridged" },
  { id: "whatsapp", name: "WhatsApp", route: "E2EE device · voice-to-skill bridge active" },
  { id: "signal", name: "Signal", route: "sealed sender · primary alert relay ready" },
  { id: "email", name: "Email", route: "IMAP / SMTP · morning triage drafts queued" },
] as const;

const MEMORY_ENTRIES = [
  {
    file: "MEMORY.md",
    tag: "Pinned facts & FTS5",
    excerpt: "§deploy: atomic symlink swap + rollback pointer verified",
  },
  {
    file: "skills/deploy.md",
    tag: "Auto-generated",
    excerpt: "procedure(release): build -> verify suite -> promote current/",
  },
  {
    file: "USER.md",
    tag: "Cross-session",
    excerpt: "prefs: Klein editorial palette, tabular mono metrics, 08:00 brief",
  },
] as const;

const TOOLBELT_TOOLS = [
  { icon: Search, label: "Web Search", spec: "Live index + citations" },
  { icon: Globe, label: "Headless Browser", spec: "Full Chromium DOM" },
  { icon: Eye, label: "Vision Audit", spec: "Screenshot + PDF diff" },
  { icon: Sparkles, label: "Image Gen", spec: "Editorial plates" },
  { icon: AudioLines, label: "Speech / TTS", spec: "Voice notes & reply" },
  { icon: Layers, label: "200+ Models", spec: "Hot-swappable routing" },
] as const;

export function FeaturesBento() {
  const [channelId, setChannelId] = useState<string>(GATEWAY_CHANNELS[0].id);
  const [memoryFile, setMemoryFile] = useState<string>(MEMORY_ENTRIES[0].file);
  const [backendId, setBackendId] = useState<string>("docker");
  const [cmdCopied, setCmdCopied] = useState(false);

  const channel = GATEWAY_CHANNELS.find((c) => c.id === channelId) ?? GATEWAY_CHANNELS[0];
  const memory = MEMORY_ENTRIES.find((m) => m.file === memoryFile) ?? MEMORY_ENTRIES[0];
  const backend = SANDBOX_BACKENDS.find((b) => b.id === backendId) ?? SANDBOX_BACKENDS[0];

  const copySandboxCmd = async () => {
    try {
      await navigator.clipboard.writeText(backend.command);
      setCmdCopied(true);
      window.setTimeout(() => setCmdCopied(false), 1800);
    } catch {
      setCmdCopied(true);
      window.setTimeout(() => setCmdCopied(false), 1800);
    }
  };

  return (
    <section className="section section-muted" id="features">
      <div className="container">
        <div className="section-header">
          <span className="plate-folio">Plate I // Capabilities</span>
          <h2 className="section-title">Everything an autonomous agent actually needs</h2>
          <p className="section-subtitle">
            Built to persist context, learn repeatable procedures, delegate parallel work cleanly, and
            run inside isolated sandboxes.
          </p>
        </div>

        <div className="bento-grid">
          <article className="bento-card wide">
            <div>
              <div className="bento-tag-row">
                <span className="bento-tag">
                  <MessageCircle size={13} aria-hidden="true" />
                  I · #1 Connect
                </span>
                <span className="bento-folio">FIG. I.1</span>
              </div>
              <h3 className="bento-title">Lives Everywhere</h3>
              <p className="bento-desc">
                One continuous identity and memory across Telegram, Discord, Slack, WhatsApp, Signal,
                and Email — start a thread anywhere and pick it up in another channel.
              </p>
            </div>
            <div className="bento-visual">
              <div className="gateway-diagram">
                <div className="gateway-hub-row">
                  <span className="gateway-hub-title">
                    <span className="gateway-hub-pulse" aria-hidden="true" />
                    <span>Hermes Gateway Core</span>
                  </span>
                  <span className="gateway-hub-meta">UNIFIED SESSION GRAPH · 6 BRIDGES</span>
                </div>

                <svg className="gateway-traces" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M300 0 V11 M50 11 H550 M50 11 V24 M150 11 V24 M250 11 V24 M350 11 V24 M450 11 V24 M550 11 V24"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.38"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                </svg>

                <div className="gateway-channels" role="tablist" aria-label="Messaging gateway channels">
                  {GATEWAY_CHANNELS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={channel.id === item.id}
                      data-testid={`gateway-channel-${item.id}`}
                      data-channel-name={item.name}
                      data-channel-route={item.route}
                      className={`gateway-node ${channel.id === item.id ? "active" : ""}`}
                      onClick={() => setChannelId(item.id)}
                    >
                      <span className="platform-chip-dot" aria-hidden="true" />
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>

                <div className="gateway-readout" aria-live="polite">
                  <span>
                    <strong>{channel.name}:</strong> {channel.route}
                  </span>
                  <span>MEM-SYNC · 100%</span>
                </div>
              </div>
            </div>
          </article>

          <article className="bento-card">
            <div>
              <div className="bento-tag-row">
                <span className="bento-tag">
                  <Brain size={13} aria-hidden="true" />
                  II · #2 Remember
                </span>
                <span className="bento-folio">FIG. I.2</span>
              </div>
              <h3 className="bento-title">Persistent Memory</h3>
              <p className="bento-desc">
                Learns your codebase and preferences, writes reusable procedural skills, and persists
                what worked across sessions.
              </p>
            </div>
            <div className="bento-visual">
              <div className="memory-files" role="tablist" aria-label="Persistent memory files">
                {MEMORY_ENTRIES.map((item) => (
                  <button
                    key={item.file}
                    type="button"
                    role="tab"
                    aria-selected={memory.file === item.file}
                    data-testid={`memory-file-${item.file}`}
                    data-memory-excerpt={item.excerpt}
                    className={`memory-item ${memory.file === item.file ? "active" : ""}`}
                    onClick={() => setMemoryFile(item.file)}
                  >
                    <code>{item.file}</code>
                    <span>{item.tag}</span>
                  </button>
                ))}
              </div>
              <div className="memory-excerpt" aria-live="polite">
                {memory.excerpt}
              </div>
            </div>
          </article>

          <article className="bento-card tall-pair">
            <div>
              <div className="bento-tag-row">
                <span className="bento-tag">
                  <CalendarClock size={13} aria-hidden="true" />
                  III · #3 Schedule
                </span>
                <span className="bento-folio">FIG. I.3</span>
              </div>
              <h3 className="bento-title">Focused Automation</h3>
              <p className="bento-desc">
                Natural-language scheduling for morning briefings, inbox triage, backups, and monitors —
                running unattended through the gateway even when your laptop is asleep.
              </p>
            </div>
            <div className="bento-visual">
              <div className="cron-timeline" aria-hidden="true">
                <div className="cron-track">
                  <span className="cron-node" style={{ left: "8.3%" }} />
                  <span className="cron-node" style={{ left: "33.3%" }} />
                  <span className="cron-node" style={{ left: "70.8%" }} />
                </div>
                <div className="cron-ticks">
                  <span>00:00</span>
                  <span>02:00 UTC</span>
                  <span>08:00</span>
                  <span>17:00</span>
                  <span>24:00</span>
                </div>
              </div>
              <div className="cron-list">
                <div className="cron-row">
                  <span className="cron-left">
                    <span className="platform-chip-dot" />
                    <span>Inbox triage &amp; drafts</span>
                  </span>
                  <span className="cron-time">Daily · 08:00</span>
                </div>
                <div className="cron-row">
                  <span className="cron-left">
                    <span className="platform-chip-dot" />
                    <span>Nightly integration audit</span>
                  </span>
                  <span className="cron-time">02:00 UTC</span>
                </div>
                <div className="cron-row">
                  <span className="cron-left">
                    <span className="platform-chip-dot" />
                    <span>Weekly portfolio &amp; docs sync</span>
                  </span>
                  <span className="cron-time">Fri · 17:00</span>
                </div>
              </div>
            </div>
          </article>

          <article className="bento-card tall-pair">
            <div>
              <div className="bento-tag-row">
                <span className="bento-tag">
                  <Cpu size={13} aria-hidden="true" />
                  IV · #4 Delegate
                </span>
                <span className="bento-folio">FIG. I.4</span>
              </div>
              <h3 className="bento-title">Tasks Multiplied</h3>
              <p className="bento-desc">
                Spawn isolated subagents with their own conversations, workspaces, and Python workflow
                pipelines to execute fan-out research without bloating main context.
              </p>
            </div>
            <div className="bento-visual">
              <div className="delegate-header">
                <strong>Coordinator · Isolated context fan-out</strong>
                <span>0 context bloat</span>
              </div>
              <svg className="delegate-connectors" viewBox="0 0 360 18" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M180 0 V9 M60 9 H300 M60 9 V18 M180 9 V18 M300 9 V18"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                />
              </svg>
              <div className="delegate-tree">
                <div className="delegate-node">
                  <div className="delegate-node-top">
                    <strong>Researcher</strong>
                    <span className="delegate-timing">14s</span>
                  </div>
                  <span className="delegate-node-status">Done · 14 sources</span>
                  <div className="delegate-detail">Cross-checked docs &amp; specs</div>
                  <div className="delegate-bar" aria-hidden="true">
                    <span className="delegate-bar-fill" style={{ width: "100%" }} />
                  </div>
                </div>
                <div className="delegate-node">
                  <div className="delegate-node-top">
                    <strong>Auditor</strong>
                    <span className="delegate-timing">9s</span>
                  </div>
                  <span className="delegate-node-status">Done · 2 flags</span>
                  <div className="delegate-detail">Caught auth &amp; timeout edges</div>
                  <div className="delegate-bar" aria-hidden="true">
                    <span className="delegate-bar-fill" style={{ width: "100%" }} />
                  </div>
                </div>
                <div className="delegate-node">
                  <div className="delegate-node-top">
                    <strong>Verifier</strong>
                    <span className="delegate-timing">19s</span>
                  </div>
                  <span className="delegate-node-status">142 / 142 pass</span>
                  <div className="delegate-detail">Clean isolated sandbox run</div>
                  <div className="delegate-bar" aria-hidden="true">
                    <span className="delegate-bar-fill" style={{ width: "100%" }} />
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="bento-card">
            <div>
              <div className="bento-tag-row">
                <span className="bento-tag">
                  <Globe size={13} aria-hidden="true" />
                  V · #5 Search
                </span>
                <span className="bento-folio">FIG. I.5</span>
              </div>
              <h3 className="bento-title">Browse the Web</h3>
              <p className="bento-desc">
                Live web search, browser automation, vision, image generation, text-to-speech, and
                multi-model reasoning built into one toolbelt.
              </p>
            </div>
            <div className="bento-visual">
              <div className="toolbelt-grid">
                {TOOLBELT_TOOLS.map(({ icon: Icon, label, spec }) => (
                  <div key={label} className="toolbelt-cell">
                    <Icon size={14} className="toolbelt-icon" aria-hidden="true" />
                    <div className="toolbelt-copy">
                      <strong>{label}</strong>
                      <span>{spec}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="bento-card wide">
            <div>
              <div className="bento-tag-row">
                <span className="bento-tag">
                  <Shield size={13} aria-hidden="true" />
                  VI · #6 Experiment
                </span>
                <span className="bento-folio">FIG. I.6</span>
              </div>
              <h3 className="bento-title">Isolated Sandboxing</h3>
              <p className="bento-desc">
                Run code safely across five execution backends — local, Docker, SSH, Singularity, and
                Modal — with container hardening and namespace isolation.
              </p>
            </div>
            <div className="bento-visual">
              <div className="sandbox-tabs-row">
                <div className="sandbox-tabs" role="tablist" aria-label="Sandbox execution backends">
                  {SANDBOX_BACKENDS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={backend.id === item.id}
                      className={`sandbox-tab ${backend.id === item.id ? "active" : ""}`}
                      data-testid={`sandbox-tab-${item.id}`}
                      onClick={() => setBackendId(item.id)}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
                <span className="sandbox-isolation-pill">NAMESPACED · ZERO HOST MUTATION</span>
              </div>

              {SANDBOX_BACKENDS.map((item) => {
                const isSelected = backend.id === item.id;
                return (
                  <div
                    key={item.id}
                    className="sandbox-detail-box"
                    data-sandbox-panel={item.id}
                    hidden={!isSelected}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                      <strong style={{ fontSize: 13.5 }}>{item.tagline}</strong>
                      <span className="surface-badge">{item.badge}</span>
                    </div>
                    <div className="sandbox-cmd-wrap">
                      <pre className="sandbox-cmd-line mono" style={{ margin: 0 }}>
                        <code>$ {item.command}</code>
                      </pre>
                      <button
                        type="button"
                        className={`sandbox-copy-btn ${isSelected && cmdCopied ? "copied" : ""}`}
                        data-testid={isSelected ? "sandbox-copy-cmd" : undefined}
                        data-copy-text={item.command}
                        onClick={() => void copySandboxCmd()}
                        aria-label="Copy sandbox command"
                      >
                        {isSelected && cmdCopied ? <Check size={12} /> : <Copy size={12} />}
                        <span>{isSelected && cmdCopied ? "Copied" : "Copy"}</span>
                      </button>
                    </div>
                    <div className="sandbox-checks">
                      {item.details.map((d) => (
                        <span key={d}>
                          <Check size={13} color="var(--success)" aria-hidden="true" />
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
