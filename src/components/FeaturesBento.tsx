import { useState } from "react";
import {
  Brain,
  CalendarClock,
  Check,
  Cpu,
  Globe,
  MessageCircle,
  Shield,
} from "lucide-react";
import { SANDBOX_BACKENDS } from "../data/content";

export function FeaturesBento() {
  const [backendId, setBackendId] = useState<string>("docker");
  const backend = SANDBOX_BACKENDS.find((b) => b.id === backendId) ?? SANDBOX_BACKENDS[0];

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
              <span className="bento-tag">
                <MessageCircle size={13} aria-hidden="true" />
                I · #1 Connect
              </span>
              <h3 className="bento-title">Lives Everywhere</h3>
              <p className="bento-desc">
                One continuous identity and memory across Telegram, Discord, Slack, WhatsApp, Signal,
                and Email — start a thread anywhere and pick it up in another channel.
              </p>
            </div>
            <div className="bento-visual">
              <div className="platform-chip-grid">
                {["Telegram", "Discord", "Slack", "WhatsApp", "Signal", "Email", "Web & Desktop", "CLI"].map(
                  (platform) => (
                    <span key={platform} className="platform-chip">
                      <span className="platform-chip-dot" aria-hidden="true" />
                      <span>{platform}</span>
                    </span>
                  ),
                )}
              </div>
            </div>
          </article>

          <article className="bento-card">
            <div>
              <span className="bento-tag">
                <Brain size={13} aria-hidden="true" />
                II · #2 Remember
              </span>
              <h3 className="bento-title">Persistent Memory</h3>
              <p className="bento-desc">
                Learns your codebase and preferences, writes reusable procedural skills, and persists
                what worked across sessions.
              </p>
            </div>
            <div className="bento-visual">
              <div className="memory-files">
                <div className="memory-item">
                  <code>MEMORY.md</code>
                  <span>Pinned facts & FTS5</span>
                </div>
                <div className="memory-item">
                  <code>skills/deploy.md</code>
                  <span>Auto-generated</span>
                </div>
                <div className="memory-item">
                  <code>USER.md</code>
                  <span>Cross-session</span>
                </div>
              </div>
            </div>
          </article>

          <article className="bento-card tall-pair">
            <div>
              <span className="bento-tag">
                <CalendarClock size={13} aria-hidden="true" />
                III · #3 Schedule
              </span>
              <h3 className="bento-title">Focused Automation</h3>
              <p className="bento-desc">
                Natural-language scheduling for morning briefings, inbox triage, backups, and monitors —
                running unattended through the gateway even when your laptop is asleep.
              </p>
            </div>
            <div className="bento-visual">
              <div className="cron-list">
                <div className="cron-row">
                  <span className="cron-left">
                    <span className="platform-chip-dot" />
                    <span>Inbox triage & drafts</span>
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
                    <span>Weekly portfolio & docs sync</span>
                  </span>
                  <span className="cron-time">Fri · 17:00</span>
                </div>
              </div>
            </div>
          </article>

          <article className="bento-card tall-pair">
            <div>
              <span className="bento-tag">
                <Cpu size={13} aria-hidden="true" />
                IV · #4 Delegate
              </span>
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
              <div className="delegate-tree">
                <div className="delegate-node">
                  <strong>Researcher</strong>
                  <span>Done · 14 sources</span>
                  <div className="delegate-detail">Cross-checked docs &amp; specs</div>
                </div>
                <div className="delegate-node">
                  <strong>Auditor</strong>
                  <span>Done · 2 flags</span>
                  <div className="delegate-detail">Caught auth &amp; timeout edges</div>
                </div>
                <div className="delegate-node">
                  <strong>Verifier</strong>
                  <span>142 / 142 pass</span>
                  <div className="delegate-detail">Clean isolated sandbox run</div>
                </div>
              </div>
            </div>
          </article>

          <article className="bento-card">
            <div>
              <span className="bento-tag">
                <Globe size={13} aria-hidden="true" />
                V · #5 Search
              </span>
              <h3 className="bento-title">Browse the Web</h3>
              <p className="bento-desc">
                Live web search, browser automation, vision, image generation, text-to-speech, and
                multi-model reasoning built into one toolbelt.
              </p>
            </div>
            <div className="bento-visual">
              <div className="capability-pills">
                {["Web Search", "Headless Browser", "Vision", "Image Gen", "Speech / TTS", "200+ Models"].map(
                  (cap) => (
                    <span key={cap} className="capability-pill">
                      {cap}
                    </span>
                  ),
                )}
              </div>
            </div>
          </article>

          <article className="bento-card wide">
            <div>
              <span className="bento-tag">
                <Shield size={13} aria-hidden="true" />
                VI · #6 Experiment
              </span>
              <h3 className="bento-title">Isolated Sandboxing</h3>
              <p className="bento-desc">
                Run code safely across five execution backends — local, Docker, SSH, Singularity, and
                Modal — with container hardening and namespace isolation.
              </p>
            </div>
            <div className="bento-visual">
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

              <div className="sandbox-detail-box">
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <strong style={{ fontSize: 13.5 }}>{backend.tagline}</strong>
                  <span className="surface-badge">{backend.badge}</span>
                </div>
                <pre className="sandbox-cmd-line mono" style={{ margin: 0 }}>
                  <code>$ {backend.command}</code>
                </pre>
                <div className="sandbox-checks">
                  {backend.details.map((d) => (
                    <span key={d}>
                      <Check size={13} color="var(--success)" aria-hidden="true" />
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
