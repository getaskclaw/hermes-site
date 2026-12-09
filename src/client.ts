import "./styles/tokens.css";
import "./styles/app.css";

function syncThemeSurface(theme: "light" | "dark") {
  const webImg = document.querySelector<HTMLImageElement>('[data-testid="surfaces-web-img"]');
  if (webImg) {
    const nextSrc = theme === "dark" ? webImg.dataset.darkSrc : webImg.dataset.lightSrc;
    if (nextSrc && webImg.getAttribute("src") !== nextSrc) {
      webImg.setAttribute("src", nextSrc);
    }
    webImg.setAttribute("alt", `Hermes Web ${theme} theme preview`);
  }

  const toggle = document.querySelector<HTMLButtonElement>('[data-testid="theme-toggle"]');
  if (toggle) {
    const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  }
}

function initSite() {
  const docEl = document.documentElement;
  const initialTheme: "light" | "dark" = docEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
  syncThemeSurface(initialTheme);

  const themeToggle = document.querySelector<HTMLButtonElement>('[data-testid="theme-toggle"]');
  themeToggle?.addEventListener("click", () => {
    const current = docEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next: "light" | "dark" = current === "dark" ? "light" : "dark";
    docEl.setAttribute("data-theme", next);
    try {
      localStorage.setItem("hermes-site-theme", next);
    } catch {
      /* ignore storage errors */
    }
    syncThemeSurface(next);
  });

  // Mobile navigation drawer
  const menuBtn = document.querySelector<HTMLButtonElement>("[data-mobile-menu-btn]");
  const drawer = document.querySelector<HTMLElement>("[data-mobile-drawer]");
  if (menuBtn && drawer) {
    const setDrawer = (open: boolean) => {
      drawer.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    };
    menuBtn.addEventListener("click", () => {
      setDrawer(!drawer.classList.contains("open"));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });
  }

  // Hero preview mode tabs
  const stageTabs = document.querySelectorAll<HTMLButtonElement>("[data-stage-tab]");
  const stagePanels = document.querySelectorAll<HTMLElement>("[data-stage-panel]");
  const stageCaption = document.querySelector<HTMLElement>('[data-testid="stage-caption"]');
  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.dataset.stageTab;
      if (!mode) return;
      stageTabs.forEach((t) => {
        const active = t.dataset.stageTab === mode;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      stagePanels.forEach((panel) => {
        panel.hidden = panel.dataset.stagePanel !== mode;
      });
      if (stageCaption) {
        stageCaption.textContent =
          mode === "demo"
            ? "Pick a session or quick action to preview Hermes in action"
            : "Actual Hermes Agent web workspace screenshot";
      }
    });
  });

  // Hero demo scenario selector & quick actions
  const scenarioBtns = document.querySelectorAll<HTMLButtonElement>("[data-scenario-id]");
  const scenarioPanels = document.querySelectorAll<HTMLElement>("[data-scenario-panel]");
  scenarioBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.scenarioId;
      if (!id) return;
      scenarioBtns.forEach((b) => b.classList.toggle("active", b.dataset.scenarioId === id));
      scenarioPanels.forEach((panel) => {
        const active = panel.dataset.scenarioPanel === id;
        panel.hidden = !active;
        panel.querySelectorAll<HTMLButtonElement>("[data-action-id]").forEach((chip) => chip.classList.remove("active"));
        panel.querySelectorAll<HTMLElement>("[data-action-response]").forEach((note) => {
          note.hidden = true;
        });
      });
    });
  });

  scenarioPanels.forEach((panel) => {
    const chips = panel.querySelectorAll<HTMLButtonElement>("[data-action-id]");
    const notes = panel.querySelectorAll<HTMLElement>("[data-action-response]");
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const actionId = chip.dataset.actionId;
        chips.forEach((c) => c.classList.toggle("active", c.dataset.actionId === actionId));
        notes.forEach((n) => {
          n.hidden = n.dataset.actionResponse !== actionId;
        });
      });
    });
  });

  // Features Bento — Gateway channels
  const gatewayNodes = document.querySelectorAll<HTMLButtonElement>("[data-channel-name]");
  const gatewayReadout = document.querySelector<HTMLElement>(".gateway-readout");
  gatewayNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const name = node.dataset.channelName || "";
      const route = node.dataset.channelRoute || "";
      gatewayNodes.forEach((n) => {
        const active = n === node;
        n.classList.toggle("active", active);
        n.setAttribute("aria-selected", String(active));
      });
      if (gatewayReadout) {
        const left = gatewayReadout.querySelector("span:first-child");
        if (left) {
          left.textContent = "";
          const strong = document.createElement("strong");
          strong.textContent = `${name}:`;
          left.append(strong, ` ${route}`);
        }
      }
    });
  });

  // Features Bento — Persistent memory files
  const memoryItems = document.querySelectorAll<HTMLButtonElement>("[data-memory-excerpt]");
  const memoryExcerpt = document.querySelector<HTMLElement>(".memory-excerpt");
  memoryItems.forEach((item) => {
    item.addEventListener("click", () => {
      memoryItems.forEach((m) => {
        const active = m === item;
        m.classList.toggle("active", active);
        m.setAttribute("aria-selected", String(active));
      });
      if (memoryExcerpt && item.dataset.memoryExcerpt) {
        memoryExcerpt.textContent = item.dataset.memoryExcerpt;
      }
    });
  });

  // Features Bento — Sandbox backend tabs
  const sandboxTabs = document.querySelectorAll<HTMLButtonElement>('[data-testid^="sandbox-tab-"]');
  const sandboxPanels = document.querySelectorAll<HTMLElement>("[data-sandbox-panel]");
  sandboxTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = (tab.getAttribute("data-testid") || "").replace("sandbox-tab-", "");
      sandboxTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      sandboxPanels.forEach((panel) => {
        panel.hidden = panel.dataset.sandboxPanel !== id;
      });
    });
  });

  // Plate II — Deployment surfaces tabs
  const surfaceTabs = document.querySelectorAll<HTMLButtonElement>('[data-testid^="surface-tab-"]');
  const surfacePanels = document.querySelectorAll<HTMLElement>("[data-surface-panel]");
  surfaceTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = (tab.getAttribute("data-testid") || "").replace("surface-tab-", "");
      surfaceTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      surfacePanels.forEach((panel) => {
        panel.hidden = panel.dataset.surfacePanel !== id;
      });
    });
  });

  // Plate III — Pricing comparison table toggle
  const compareBtn = document.querySelector<HTMLButtonElement>('[data-testid="pricing-compare-toggle"]');
  const compareTable = document.querySelector<HTMLElement>('[data-testid="pricing-compare-table"]');
  if (compareBtn && compareTable) {
    const labelSpan = compareBtn.querySelector<HTMLElement>("[data-compare-label]");
    const chevUp = compareBtn.querySelector<HTMLElement>(".compare-chevron-up");
    const chevDown = compareBtn.querySelector<HTMLElement>(".compare-chevron-down");
    compareBtn.addEventListener("click", () => {
      const nextOpen = compareTable.hidden;
      compareTable.hidden = !nextOpen;
      compareBtn.setAttribute("aria-expanded", String(nextOpen));
      if (labelSpan) {
        labelSpan.textContent = nextOpen ? "Hide full plan comparison" : "Compare all plan specs";
      }
      if (chevUp) chevUp.hidden = !nextOpen;
      if (chevDown) chevDown.hidden = nextOpen;
    });
  }

  // Plate IV — FAQ accordion
  const faqItems = document.querySelectorAll<HTMLElement>(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector<HTMLButtonElement>('[data-testid^="faq-trigger-"]');
    trigger?.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");
      faqItems.forEach((other) => {
        const active = other === item && willOpen;
        other.classList.toggle("open", active);
        const btn = other.querySelector<HTMLButtonElement>('[data-testid^="faq-trigger-"]');
        btn?.setAttribute("aria-expanded", String(active));
      });
    });
  });

  // Clipboard copy buttons
  document.querySelectorAll<HTMLButtonElement>("[data-copy-text]").forEach((btn) => {
    let timer = 0;
    const labelEl = btn.querySelector("span:last-of-type");
    const originalText = labelEl?.textContent || "Copy";
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copyText;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        /* ignore clipboard restrictions */
      }
      btn.classList.add("copied");
      if (labelEl) labelEl.textContent = originalText.includes("script") ? "Copied!" : "Copied";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.classList.remove("copied");
        if (labelEl) labelEl.textContent = originalText;
      }, 1800);
    });
  });

  // Scroll progress fallback ONLY if CSS animation-timeline: scroll() is unsupported
  if (typeof CSS === "undefined" || !CSS.supports("animation-timeline", "scroll()")) {
    const bar = document.querySelector<HTMLElement>(".scroll-progress-bar");
    if (bar) {
      let maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      let rafId = 0;
      const ro = new ResizeObserver(() => {
        maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      });
      ro.observe(docEl);
      const update = () => {
        rafId = 0;
        const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        bar.style.transform = `scaleX(${p.toFixed(4)})`;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!rafId) rafId = requestAnimationFrame(update);
        },
        { passive: true },
      );
      update();
    }
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSite, { once: true });
} else {
  initSite();
}
