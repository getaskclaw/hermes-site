import "./styles/tokens.css";
import "./styles/app.css";

const q = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const qa = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelectorAll<T>(s);

type Edition = "klein" | "vermilion" | "verdigris" | "mezzotint";
const EDITIONS = new Set<string>(["klein", "vermilion", "verdigris", "mezzotint"]);
const isEdition = (v: string | null | undefined): v is Edition => typeof v === "string" && EDITIONS.has(v);

const EDITION_LABELS: Record<Edition, { marginNote: string; folio: string }> = {
  klein: { marginNote: "EDITION II · KLEIN BLUEPRINT", folio: "Klein Blueprint · Edition II" },
  vermilion: { marginNote: "EDITION II · VERMILION WOODBLOCK", folio: "Vermilion Woodblock · Edition II" },
  verdigris: { marginNote: "EDITION II · VERDIGRIS FOLIO", folio: "Verdigris Folio · Edition II" },
  mezzotint: { marginNote: "EDITION II · SEPIA MEZZOTINT", folio: "Sepia Mezzotint · Edition II" },
};

function syncEditionUI(edition: Edition) {
  document.documentElement.setAttribute("data-edition", edition);
  qa<HTMLButtonElement>("[data-edition-btn]").forEach((btn) => {
    const active = btn.dataset.editionBtn === edition;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-checked", String(active));
    btn.tabIndex = active ? 0 : -1;
  });
  const copy = EDITION_LABELS[edition];
  const marginNote = q("[data-edition-margin-note]");
  if (marginNote) marginNote.textContent = copy.marginNote;
  const folio = q("[data-edition-folio]");
  if (folio) folio.textContent = copy.folio;
}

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

function wireTabArrows(tabs: NodeListOf<HTMLElement>, signal: AbortSignal) {
  const list = [...tabs];
  list.forEach((tab, idx) => {
    tab.addEventListener("keydown", (e) => {
      let nextIdx = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % list.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (idx - 1 + list.length) % list.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = list.length - 1;
      if (nextIdx >= 0) {
        e.preventDefault();
        list[nextIdx].focus();
        list[nextIdx].click();
      }
    }, { signal });
  });
}

function bindTabs(
  tabSel: string,
  panelSel: string,
  getId: (el: HTMLElement) => string,
  signal: AbortSignal,
  opts: { pressed?: boolean; roving?: boolean; onSwitch?: (id: string) => void } = {},
) {
  const tabs = qa<HTMLElement>(tabSel);
  const panels = qa<HTMLElement>(panelSel);
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = getId(tab);
      tabs.forEach((t) => {
        const active = getId(t) === id;
        t.classList.toggle("active", active);
        if (t.hasAttribute("aria-selected")) t.setAttribute("aria-selected", String(active));
        if (opts.pressed) t.setAttribute("aria-pressed", String(active));
        if (opts.roving) t.tabIndex = active ? 0 : -1;
      });
      panels.forEach((p) => { p.hidden = getId(p) !== id; });
      opts.onSwitch?.(id);
    }, { signal });
  });
  if (opts.roving) wireTabArrows(tabs, signal);
}

export function initSite(): () => void {
  const docEl = document.documentElement;
  if (docEl.dataset.siteInit || !q('[data-testid="theme-toggle"]')) return () => {};
  docEl.dataset.siteInit = "1";

  const ac = new AbortController();
  const { signal } = ac;
  let ro: ResizeObserver | null = null;

  const getTheme = (): "light" | "dark" => (docEl.getAttribute("data-theme") === "dark" ? "dark" : "light");
  const getEdition = (): Edition => {
    const cur = docEl.getAttribute("data-edition");
    return isEdition(cur) ? cur : "klein";
  };
  syncThemeSurface(getTheme());
  syncEditionUI(getEdition());

  q('[data-testid="theme-toggle"]')?.addEventListener("click", () => {
    const next = getTheme() === "dark" ? "light" : "dark";
    docEl.setAttribute("data-theme", next);
    try { localStorage.setItem("hermes-site-theme", next); } catch { /* ignore */ }
    syncThemeSurface(next);
  }, { signal });

  qa<HTMLButtonElement>("[data-edition-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.editionBtn;
      if (!isEdition(next)) return;
      try { localStorage.setItem("hermes-site-edition", next); } catch { /* ignore */ }
      syncEditionUI(next);
    }, { signal });
  });
  qa("[data-edition-group]").forEach((group) => wireTabArrows(qa<HTMLElement>("[data-edition-btn]", group), signal));

  window.addEventListener("storage", (e) => {
    if (e.storageArea && e.storageArea !== localStorage) return;
    if (e.key === null || e.key === "hermes-site-theme") {
      const val = e.key === null ? null : e.newValue;
      const nextTheme = val === "dark" ? "dark" : "light";
      docEl.setAttribute("data-theme", nextTheme);
      syncThemeSurface(nextTheme);
    }
    if (e.key === null || e.key === "hermes-site-edition") {
      const val = e.key === null ? null : e.newValue;
      syncEditionUI(isEdition(val) ? val : "klein");
    }
  }, { signal });

  const menuBtn = q<HTMLButtonElement>("[data-mobile-menu-btn]");
  const drawer = q("[data-mobile-drawer]");
  if (menuBtn && drawer) {
    const setDrawer = (open: boolean) => {
      drawer.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", `${open ? "Close" : "Open"} navigation menu`);
    };
    menuBtn.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")), { signal });
    qa("a", drawer).forEach((a) => a.addEventListener("click", () => setDrawer(false), { signal }));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        setDrawer(false);
        menuBtn.focus();
      }
    }, { signal });
    const mq = window.matchMedia("(min-width: 861px)");
    mq.addEventListener("change", (e) => {
      if (e.matches && drawer.classList.contains("open")) setDrawer(false);
    }, { signal });
  }

  const stageCaption = q('[data-testid="stage-caption"]');
  bindTabs("[data-stage-tab]", "[data-stage-panel]", (el) => el.dataset.stageTab || el.dataset.stagePanel || "", signal, {
    roving: true,
    onSwitch: (id) => {
      if (stageCaption) stageCaption.textContent = id === "demo" ? "Pick a session or quick action to preview Hermes in action" : "Actual Hermes Agent web workspace screenshot";
    },
  });

  bindTabs("[data-scenario-id]", "[data-scenario-panel]", (el) => el.dataset.scenarioId || el.dataset.scenarioPanel || "", signal, {
    pressed: true,
    onSwitch: () => {
      qa("[data-action-id]").forEach((c) => { c.classList.remove("active"); c.setAttribute("aria-pressed", "false"); });
      qa("[data-action-response]").forEach((n) => { (n as HTMLElement).hidden = true; });
    },
  });

  qa("[data-scenario-panel]").forEach((panel) => {
    const chips = qa("[data-action-id]", panel);
    const notes = qa("[data-action-response]", panel);
    chips.forEach((chip) => chip.addEventListener("click", () => {
      const id = (chip as HTMLElement).dataset.actionId;
      chips.forEach((c) => {
        const active = (c as HTMLElement).dataset.actionId === id;
        c.classList.toggle("active", active);
        c.setAttribute("aria-pressed", String(active));
      });
      notes.forEach((n) => { (n as HTMLElement).hidden = (n as HTMLElement).dataset.actionResponse !== id; });
    }, { signal }));
  });

  const gatewayNodes = qa<HTMLButtonElement>("[data-channel-name]");
  const readoutLeft = q(".gateway-readout span:first-child");
  gatewayNodes.forEach((node) => node.addEventListener("click", () => {
    gatewayNodes.forEach((n) => {
      const active = n === node;
      n.classList.toggle("active", active);
      n.setAttribute("aria-selected", String(active));
      n.tabIndex = active ? 0 : -1;
    });
    if (readoutLeft) {
      readoutLeft.textContent = "";
      const strong = document.createElement("strong");
      strong.textContent = `${node.dataset.channelName || ""}:`;
      readoutLeft.append(strong, ` ${node.dataset.channelRoute || ""}`);
    }
  }, { signal }));
  wireTabArrows(gatewayNodes, signal);

  const memoryItems = qa<HTMLButtonElement>("[data-memory-excerpt]");
  const memoryExcerpt = q(".memory-excerpt");
  memoryItems.forEach((item) => item.addEventListener("click", () => {
    memoryItems.forEach((m) => {
      const active = m === item;
      m.classList.toggle("active", active);
      m.setAttribute("aria-selected", String(active));
      m.tabIndex = active ? 0 : -1;
    });
    if (memoryExcerpt && item.dataset.memoryExcerpt) memoryExcerpt.textContent = item.dataset.memoryExcerpt;
  }, { signal }));
  wireTabArrows(memoryItems, signal);

  bindTabs('[data-testid^="sandbox-tab-"]', "[data-sandbox-panel]", (el) => el.dataset.sandboxPanel || (el.getAttribute("data-testid") || "").replace("sandbox-tab-", ""), signal, { roving: true });
  bindTabs('[data-testid^="surface-tab-"]', "[data-surface-panel]", (el) => el.dataset.surfacePanel || (el.getAttribute("data-testid") || "").replace("surface-tab-", ""), signal, { roving: true });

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
  }, { signal });

  const faqItems = qa(".faq-item");
  faqItems.forEach((item) => q('[data-testid^="faq-trigger-"]', item)?.addEventListener("click", () => {
    const open = !item.classList.contains("open");
    faqItems.forEach((o) => {
      const on = o === item && open;
      o.classList.toggle("open", on);
      q('[data-testid^="faq-trigger-"]', o)?.setAttribute("aria-expanded", String(on));
      const wrap = q<HTMLElement>(".faq-answer-wrap", o);
      if (wrap) wrap.inert = !on;
    });
  }, { signal }));

  qa<HTMLButtonElement>("[data-copy-text]").forEach((btn) => {
    let timer = 0;
    const label = q("span:last-of-type", btn);
    const orig = label?.textContent || "Copy";
    btn.addEventListener("click", async () => {
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(btn.dataset.copyText || "");
        btn.classList.remove("copy-failed");
        btn.classList.add("copied");
        if (label) label.textContent = orig.includes("script") ? "Copied!" : "Copied";
      } catch {
        btn.classList.remove("copied");
        btn.classList.add("copy-failed");
        if (label) label.textContent = "Copy failed";
      }
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.classList.remove("copied", "copy-failed");
        if (label) label.textContent = orig;
      }, 1800);
    }, { signal });
  });

  if (typeof CSS === "undefined" || !CSS.supports("animation-timeline", "scroll()")) {
    const bar = q(".scroll-progress-bar");
    if (bar) {
      let max = Math.max(1, docEl.scrollHeight - window.innerHeight), raf = 0;
      const updateMax = () => { max = Math.max(1, docEl.scrollHeight - window.innerHeight); };
      ro = new ResizeObserver(updateMax);
      ro.observe(docEl);
      window.addEventListener("resize", updateMax, { passive: true, signal });
      const draw = () => { raf = 0; bar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4)})`; };
      window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(draw); }, { passive: true, signal });
      draw();
    }
  }

  const cleanup = () => {
    ac.abort();
    ro?.disconnect();
    delete docEl.dataset.siteInit;
  };
  (window as unknown as { __hermesCleanup?: () => void; __hermesInit?: typeof initSite }).__hermesCleanup = cleanup;
  (window as unknown as { __hermesInit?: typeof initSite }).__hermesInit = initSite;
  return cleanup;
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { initSite(); }, { once: true });
else initSite();
