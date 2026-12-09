import "./styles/tokens.css";
import "./styles/app.css";

const q = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const qa = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelectorAll<T>(s);

function syncThemeSurface(theme: "light" | "dark") {
  const img = q<HTMLImageElement>('[data-testid="surfaces-web-img"]');
  const nextSrc = theme === "dark" ? img?.dataset.darkSrc : img?.dataset.lightSrc;
  if (img && nextSrc) {
    if (img.getAttribute("src") !== nextSrc) img.setAttribute("src", nextSrc);
    img.alt = `Hermes Web ${theme} theme preview`;
  }
  const toggle = q<HTMLButtonElement>('[data-testid="theme-toggle"]');
  if (toggle) {
    const label = `Switch to ${theme === "dark" ? "light" : "dark"} mode`;
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
  }
}

function bindTabs(tabSel: string, panelSel: string, getId: (el: HTMLElement) => string, onSwitch?: (id: string) => void) {
  const tabs = qa<HTMLElement>(tabSel);
  const panels = qa<HTMLElement>(panelSel);
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = getId(tab);
      tabs.forEach((t) => {
        const active = getId(t) === id;
        t.classList.toggle("active", active);
        if (t.hasAttribute("aria-selected")) t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => { p.hidden = getId(p) !== id; });
      onSwitch?.(id);
    });
  });
}

export function initSite() {
  const docEl = document.documentElement;
  if (docEl.dataset.siteInit || !q('[data-testid="theme-toggle"]')) return;
  docEl.dataset.siteInit = "1";

  const getTheme = (): "light" | "dark" => (docEl.getAttribute("data-theme") === "dark" ? "dark" : "light");
  syncThemeSurface(getTheme());

  q('[data-testid="theme-toggle"]')?.addEventListener("click", () => {
    const next = getTheme() === "dark" ? "light" : "dark";
    docEl.setAttribute("data-theme", next);
    try { localStorage.setItem("hermes-site-theme", next); } catch { /* ignore */ }
    syncThemeSurface(next);
  });

  const menuBtn = q<HTMLButtonElement>("[data-mobile-menu-btn]");
  const drawer = q("[data-mobile-drawer]");
  if (menuBtn && drawer) {
    const setDrawer = (open: boolean) => {
      drawer.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", `${open ? "Close" : "Open"} navigation menu`);
    };
    menuBtn.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
    qa("a", drawer).forEach((a) => a.addEventListener("click", () => setDrawer(false)));
  }

  const stageCaption = q('[data-testid="stage-caption"]');
  bindTabs("[data-stage-tab]", "[data-stage-panel]", (el) => el.dataset.stageTab || el.dataset.stagePanel || "", (id) => {
    if (stageCaption) stageCaption.textContent = id === "demo" ? "Pick a session or quick action to preview Hermes in action" : "Actual Hermes Agent web workspace screenshot";
  });

  bindTabs("[data-scenario-id]", "[data-scenario-panel]", (el) => el.dataset.scenarioId || el.dataset.scenarioPanel || "", () => {
    qa("[data-action-id]").forEach((c) => c.classList.remove("active"));
    qa("[data-action-response]").forEach((n) => { (n as HTMLElement).hidden = true; });
  });

  qa("[data-scenario-panel]").forEach((panel) => {
    const chips = qa("[data-action-id]", panel);
    const notes = qa("[data-action-response]", panel);
    chips.forEach((chip) => chip.addEventListener("click", () => {
      const id = (chip as HTMLElement).dataset.actionId;
      chips.forEach((c) => c.classList.toggle("active", (c as HTMLElement).dataset.actionId === id));
      notes.forEach((n) => { (n as HTMLElement).hidden = (n as HTMLElement).dataset.actionResponse !== id; });
    }));
  });

  const gatewayNodes = qa<HTMLButtonElement>("[data-channel-name]");
  const readoutLeft = q(".gateway-readout span:first-child");
  gatewayNodes.forEach((node) => node.addEventListener("click", () => {
    gatewayNodes.forEach((n) => { n.classList.toggle("active", n === node); n.setAttribute("aria-selected", String(n === node)); });
    if (readoutLeft) {
      readoutLeft.textContent = "";
      const strong = document.createElement("strong");
      strong.textContent = `${node.dataset.channelName || ""}:`;
      readoutLeft.append(strong, ` ${node.dataset.channelRoute || ""}`);
    }
  }));

  const memoryItems = qa<HTMLButtonElement>("[data-memory-excerpt]");
  const memoryExcerpt = q(".memory-excerpt");
  memoryItems.forEach((item) => item.addEventListener("click", () => {
    memoryItems.forEach((m) => { m.classList.toggle("active", m === item); m.setAttribute("aria-selected", String(m === item)); });
    if (memoryExcerpt && item.dataset.memoryExcerpt) memoryExcerpt.textContent = item.dataset.memoryExcerpt;
  }));

  bindTabs('[data-testid^="sandbox-tab-"]', "[data-sandbox-panel]", (el) => el.dataset.sandboxPanel || (el.getAttribute("data-testid") || "").replace("sandbox-tab-", ""));
  bindTabs('[data-testid^="surface-tab-"]', "[data-surface-panel]", (el) => el.dataset.surfacePanel || (el.getAttribute("data-testid") || "").replace("surface-tab-", ""));

  const compareBtn = q<HTMLButtonElement>('[data-testid="pricing-compare-toggle"]');
  const compareTable = q('[data-testid="pricing-compare-table"]');
  compareBtn?.addEventListener("click", () => {
    if (!compareTable) return;
    const next = compareTable.hidden;
    compareTable.hidden = !next;
    compareBtn.setAttribute("aria-expanded", String(next));
    const label = q("[data-compare-label]", compareBtn);
    if (label) label.textContent = next ? "Hide full plan comparison" : "Compare all plan specs";
    const up = q(".compare-chevron-up", compareBtn);
    const down = q(".compare-chevron-down", compareBtn);
    if (up) up.hidden = !next;
    if (down) down.hidden = next;
  });

  const faqItems = qa(".faq-item");
  faqItems.forEach((item) => q('[data-testid^="faq-trigger-"]', item)?.addEventListener("click", () => {
    const open = !item.classList.contains("open");
    faqItems.forEach((o) => {
      const on = o === item && open;
      o.classList.toggle("open", on);
      q('[data-testid^="faq-trigger-"]', o)?.setAttribute("aria-expanded", String(on));
    });
  }));

  qa<HTMLButtonElement>("[data-copy-text]").forEach((btn) => {
    let timer = 0;
    const label = q("span:last-of-type", btn);
    const orig = label?.textContent || "Copy";
    btn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copyText || ""); } catch { /* ignore */ }
      btn.classList.add("copied");
      if (label) label.textContent = orig.includes("script") ? "Copied!" : "Copied";
      clearTimeout(timer);
      timer = window.setTimeout(() => { btn.classList.remove("copied"); if (label) label.textContent = orig; }, 1800);
    });
  });

  if (typeof CSS === "undefined" || !CSS.supports("animation-timeline", "scroll()")) {
    const bar = q(".scroll-progress-bar");
    if (bar) {
      let max = Math.max(1, docEl.scrollHeight - window.innerHeight), raf = 0;
      new ResizeObserver(() => { max = Math.max(1, docEl.scrollHeight - window.innerHeight); }).observe(docEl);
      const draw = () => { raf = 0; bar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4)})`; };
      window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(draw); }, { passive: true });
      draw();
    }
  }
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initSite, { once: true });
else initSite();
