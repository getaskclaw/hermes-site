import type { ReactNode } from "react";
import { AudioLines, Brain, CalendarClock, Check, Copy, Cpu, Eye, Globe, Layers, MessageCircle, Search, Shield, Sparkles } from "lucide-react";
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
  { file: "MEMORY.md", tag: "Pinned facts & FTS5", excerpt: "§deploy: atomic symlink swap + rollback pointer verified" },
  { file: "skills/deploy.md", tag: "Auto-generated", excerpt: "procedure(release): build -> verify suite -> promote current/" },
  { file: "USER.md", tag: "Cross-session", excerpt: "prefs: Klein editorial palette, tabular mono metrics, 08:00 brief" },
] as const;

const CRON_JOBS = [
  ["Inbox triage & drafts", "Daily · 08:00"],
  ["Nightly integration audit", "02:00 UTC"],
  ["Weekly portfolio & docs sync", "Fri · 17:00"],
] as const;

const DELEGATES = [
  ["Researcher", "14s", "Done · 14 sources", "Cross-checked docs & specs"],
  ["Auditor", "9s", "Done · 2 flags", "Caught auth & timeout edges"],
  ["Verifier", "19s", "142 / 142 pass", "Clean isolated sandbox run"],
] as const;

const TOOLBELT_TOOLS = [
  { icon: Search, label: "Web Search", spec: "Live index + citations" },
  { icon: Globe, label: "Headless Browser", spec: "Full Chromium DOM" },
  { icon: Eye, label: "Vision Audit", spec: "Screenshot + PDF diff" },
  { icon: Sparkles, label: "Image Gen", spec: "Editorial plates" },
  { icon: AudioLines, label: "Speech / TTS", spec: "Voice notes & reply" },
  { icon: Layers, label: "200+ Models", spec: "Hot-swappable routing" },
] as const;

function BentoCard({ tag, folio, title, desc, icon: Icon, span, children }: {
  tag: string; folio: string; title: string; desc: string; icon: typeof Globe; span?: "wide" | "tall-pair"; children: ReactNode;
}) {
  return (
    <article className={`bento-card ${span || ""}`}>
      <div>
        <div className="bento-tag-row">
          <span className="bento-tag"><Icon size={13} aria-hidden="true" />{tag}</span>
          <span className="bento-folio">{folio}</span>
        </div>
        <h3 className="bento-title">{title}</h3>
        <p className="bento-desc">{desc}</p>
      </div>
      <div className="bento-visual">{children}</div>
    </article>
  );
}

export function FeaturesBento() {
  return (
    <section className="section section-muted" id="features">
      <div className="container">
        <div className="section-header">
          <span className="plate-folio">Plate I // Capabilities</span>
          <h2 className="section-title">Everything an autonomous agent actually needs</h2>
          <p className="section-subtitle">
            Built to persist context, learn repeatable procedures, delegate parallel work cleanly, and run inside isolated sandboxes.
          </p>
        </div>

        <div className="bento-grid">
          <BentoCard span="wide" icon={MessageCircle} tag="I · #1 Connect" folio="FIG. I.1" title="Lives Everywhere" desc="One continuous identity and memory across Telegram, Discord, Slack, WhatsApp, Signal, and Email — start a thread anywhere and pick it up in another channel.">
            <div className="gateway-diagram">
              <div className="gateway-hub-row">
                <span className="gateway-hub-title"><span className="gateway-hub-pulse" aria-hidden="true" /><span>Hermes Gateway Core</span></span>
                <span className="gateway-hub-meta">UNIFIED SESSION GRAPH · 6 BRIDGES</span>
              </div>
              <svg className="gateway-traces" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true">
                <path d="M300 0 V11 M50 11 H550 M50 11 V24 M150 11 V24 M250 11 V24 M350 11 V24 M450 11 V24 M550 11 V24" fill="none" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.2" strokeDasharray="3 3" />
              </svg>
              <div className="gateway-channels" role="tablist" aria-label="Messaging gateway channels">
                {GATEWAY_CHANNELS.map((c, idx) => (
                  <button key={c.id} id={`gateway-tab-${c.id}`} type="button" role="tab" aria-selected={idx === 0} aria-controls="gateway-readout-panel" tabIndex={idx === 0 ? 0 : -1} data-testid={`gateway-channel-${c.id}`} data-channel-name={c.name} data-channel-route={c.route} className={`gateway-node ${idx === 0 ? "active" : ""}`}>
                    <span className="platform-chip-dot" aria-hidden="true" /><span>{c.name}</span>
                  </button>
                ))}
              </div>
              <div id="gateway-readout-panel" role="tabpanel" className="gateway-readout" aria-live="polite">
                <span><strong>{GATEWAY_CHANNELS[0].name}:</strong> {GATEWAY_CHANNELS[0].route}</span>
                <span>SQLite FTS5 · Markdown</span>
              </div>
            </div>
          </BentoCard>

          <BentoCard icon={Brain} tag="II · #2 Remember" folio="FIG. I.2" title="Persistent Memory" desc="Learns your codebase and preferences, writes reusable procedural skills, and persists what worked across sessions.">
            <div className="memory-files" role="tablist" aria-label="Persistent memory files">
              {MEMORY_ENTRIES.map((m, idx) => (
                <button key={m.file} id={`memory-tab-${idx}`} type="button" role="tab" aria-selected={idx === 0} aria-controls="memory-excerpt-panel" tabIndex={idx === 0 ? 0 : -1} data-testid={`memory-file-${m.file}`} data-memory-excerpt={m.excerpt} className={`memory-item ${idx === 0 ? "active" : ""}`}>
                  <code>{m.file}</code><span>{m.tag}</span>
                </button>
              ))}
            </div>
            <div id="memory-excerpt-panel" role="tabpanel" className="memory-excerpt" aria-live="polite">{MEMORY_ENTRIES[0].excerpt}</div>
          </BentoCard>

          <BentoCard span="tall-pair" icon={CalendarClock} tag="III · #3 Schedule" folio="FIG. I.3" title="Focused Automation" desc="Natural-language scheduling for morning briefings, inbox triage, backups, and monitors — running unattended through the gateway even when your laptop is asleep.">
            <div className="cron-timeline" aria-hidden="true">
              <div className="cron-track">
                {["8.3%", "33.3%", "70.8%"].map((left) => <span key={left} className="cron-node" style={{ left }} />)}
              </div>
              <div className="cron-ticks">
                {["00:00", "02:00 UTC", "08:00", "17:00", "24:00"].map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>
            <div className="cron-list">
              {CRON_JOBS.map(([name, time]) => (
                <div key={name} className="cron-row">
                  <span className="cron-left"><span className="platform-chip-dot" /><span>{name}</span></span>
                  <span className="cron-time">{time}</span>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard span="tall-pair" icon={Cpu} tag="IV · #4 Delegate" folio="FIG. I.4" title="Tasks Multiplied" desc="Spawn isolated subagents with their own conversations, workspaces, and Python workflow pipelines to execute fan-out research without bloating main context.">
            <div className="delegate-header"><strong>Coordinator · Isolated context fan-out</strong><span>0 context bloat</span></div>
            <svg className="delegate-connectors" viewBox="0 0 360 18" preserveAspectRatio="none" aria-hidden="true">
              <path d="M180 0 V9 M60 9 H300 M60 9 V18 M180 9 V18 M300 9 V18" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
            </svg>
            <div className="delegate-tree">
              {DELEGATES.map(([name, timing, status, detail]) => (
                <div key={name} className="delegate-node">
                  <div className="delegate-node-top"><strong>{name}</strong><span className="delegate-timing">{timing}</span></div>
                  <span className="delegate-node-status">{status}</span>
                  <div className="delegate-detail">{detail}</div>
                  <div className="delegate-bar" aria-hidden="true"><span className="delegate-bar-fill" style={{ width: "100%" }} /></div>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard icon={Globe} tag="V · #5 Search" folio="FIG. I.5" title="Browse the Web" desc="Live web search, browser automation, vision, image generation, text-to-speech, and multi-model reasoning built into one toolbelt.">
            <div className="toolbelt-grid">
              {TOOLBELT_TOOLS.map(({ icon: Icon, label, spec }) => (
                <div key={label} className="toolbelt-cell">
                  <Icon size={14} className="toolbelt-icon" aria-hidden="true" />
                  <div className="toolbelt-copy"><strong>{label}</strong><span>{spec}</span></div>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard span="wide" icon={Shield} tag="VI · #6 Experiment" folio="FIG. I.6" title="Isolated Sandboxing" desc="Run code safely across five execution backends — local, Docker, SSH, Singularity, and Modal — with container hardening and namespace isolation.">
            <div className="sandbox-tabs-row">
              <div className="sandbox-tabs" role="tablist" aria-label="Sandbox execution backends">
                {SANDBOX_BACKENDS.map((item) => (
                  <button key={item.id} id={`sandbox-tab-${item.id}`} type="button" role="tab" aria-selected={item.id === "docker"} aria-controls={`sandbox-panel-${item.id}`} tabIndex={item.id === "docker" ? 0 : -1} className={`sandbox-tab ${item.id === "docker" ? "active" : ""}`} data-testid={`sandbox-tab-${item.id}`}>{item.name}</button>
                ))}
              </div>
              <span className="sandbox-isolation-pill">NAMESPACED · ZERO HOST MUTATION</span>
            </div>
            {SANDBOX_BACKENDS.map((item) => (
              <div key={item.id} id={`sandbox-panel-${item.id}`} role="tabpanel" aria-labelledby={`sandbox-tab-${item.id}`} className="sandbox-detail-box" data-sandbox-panel={item.id} hidden={item.id !== "docker"}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <strong style={{ fontSize: 13.5 }}>{item.tagline}</strong>
                  <span className="surface-badge">{item.badge}</span>
                </div>
                <div className="sandbox-cmd-wrap">
                  <pre className="sandbox-cmd-line mono" style={{ margin: 0 }}><code>$ {item.command}</code></pre>
                  <button type="button" className="sandbox-copy-btn" data-testid={`sandbox-copy-${item.id}`} data-copy-text={item.command} aria-label="Copy sandbox command">
                    <Copy size={12} aria-hidden="true" /><span>Copy</span>
                  </button>
                </div>
                <div className="sandbox-checks">
                  {item.details.map((d) => <span key={d}><Check size={13} color="var(--success)" aria-hidden="true" />{d}</span>)}
                </div>
              </div>
            ))}
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
