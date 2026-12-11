import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import path from "node:path";
import test, { after, before } from "node:test";
import { contrastRatio, createRng, forAll, parseRgb, pick, randInt, sampleViewports, SEED } from "./prop-helpers.mjs";

const rootDir = path.resolve(import.meta.dirname, "..");
const distDir = path.join(rootDir, "dist");
const require = createRequire(import.meta.url);
const pwMod = process.env.PLAYWRIGHT_MODULE || "playwright";
const { chromium } = require(pwMod);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

let targetUrl = process.env.TARGET_URL || "";
let server = null;
let browser = null;

async function startDistServer() {
  const srv = http.createServer((req, res) => {
    const cleanPath = decodeURIComponent((req.url || "/").split("?")[0]);
    const isStaticAsset = cleanPath.startsWith("/assets/") || cleanPath.startsWith("/fonts/") || cleanPath === "/favicon.svg";
    const rel = cleanPath === "/" ? "index.html" : cleanPath.replace(/^\/+/, "");
    let abs = path.resolve(distDir, rel);

    if (!abs.startsWith(distDir) || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
      if (isStaticAsset) {
        res.writeHead(404).end("Not found");
        return;
      }
      abs = path.join(distDir, "index.html");
    }
    const ext = path.extname(abs);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(abs).pipe(res);
  });
  await new Promise((resolve) => srv.listen(0, "127.0.0.1", resolve));
  const addr = srv.address();
  return { srv, url: `http://127.0.0.1:${addr.port}/` };
}

before(async () => {
  if (!targetUrl) {
    const started = await startDistServer();
    server = started.srv;
    targetUrl = started.url;
  }
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
  if (server) await new Promise((resolve) => server.close(resolve));
});

test(`P05 & P06: Zero horizontal overflow, CLI visibility switch & unclipped hero stage tabs (seed=${SEED})`, async () => {
  const rng = createRng(SEED ^ 0x506);
  const mobileWidths = sampleViewports(rng, 2, 320, 640, [320, 390, 640]);
  const desktopWidths = sampleViewports(rng, 2, 641, 1920, [641, 861, 960, 1080, 1440]);
  const allWidths = [...mobileWidths, ...desktopWidths];

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(targetUrl, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);

  await forAll(allWidths.length, (i) => allWidths[i], async (w) => {
    await page.setViewportSize({ width: w, height: 844 });
    await page.waitForTimeout(40);
    const res = await page.evaluate(() => {
      const vw = window.innerWidth;
      const overflowX = document.documentElement.scrollWidth - vw;
      const cliDisplay = getComputedStyle(document.querySelector(".hero-cli-bar")).display;
      const mobileCliDisplay = getComputedStyle(document.querySelector('[data-testid="hero-cli-mobile-link"]')).display;
      const banner = document.querySelector('[data-testid="unofficial-banner"]');
      const bannerRect = banner.getBoundingClientRect();
      const bannerLink = banner.querySelector('a[href*="hermesagent.com"]');
      const seg = document.querySelector(".segmented").getBoundingClientRect();
      const tabs = ["stage-tab-demo", "stage-tab-light", "stage-tab-dark"].map((id) => {
        const r = document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect();
        return { id, left: r.left, right: r.right };
      });
      return { overflowX, cliDisplay, mobileCliDisplay, bannerVisible: bannerRect.height > 10 && bannerRect.top >= 0, hasOfficialLink: Boolean(bannerLink), seg, tabs };
    });

    assert.equal(res.overflowX, 0, `Horizontal overflow at width=${w}: ${res.overflowX}px`);
    assert.ok(res.bannerVisible && res.hasOfficialLink, `Unofficial banner broken at width=${w}`);
    if (w <= 640) {
      assert.equal(res.cliDisplay, "none");
      assert.notEqual(res.mobileCliDisplay, "none");
    } else {
      assert.notEqual(res.cliDisplay, "none");
      assert.equal(res.mobileCliDisplay, "none");
    }
    for (let i = 0; i < res.tabs.length; i++) {
      const t = res.tabs[i];
      assert.ok(t.left >= res.seg.left - 1 && t.right <= res.seg.right + 1, `${t.id} clipped at width=${w}`);
      assert.ok(t.left >= 0 && t.right <= w, `${t.id} outside viewport at width=${w}`);
      if (i > 0) assert.ok(res.tabs[i - 1].right <= t.left + 1, `Tab overlap at width=${w}`);
    }
  });
  await ctx.close();
});

test(`P07: Hero two-line title balance & pricing CTA baseline alignment + allowance ordering (seed=${SEED})`, async () => {
  const rng = createRng(SEED ^ 0x707);
  const widths = sampleViewports(rng, 2, 1081, 1920, [1081, 1280, 1440]);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(targetUrl, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);

  await forAll(widths.length, (i) => widths[i], async (w) => {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(40);
    const res = await page.evaluate(() => {
      const line1 = document.querySelector(".hero-title-line").getBoundingClientRect();
      const line2 = document.querySelector(".hero-title-accent");
      const cards = [...document.querySelectorAll(".price-card")].map((c) => ({
        btnTop: Math.round(c.querySelector(".btn").getBoundingClientRect().top),
        allowanceBottom: Math.round(c.querySelector(".price-allowance").getBoundingClientRect().bottom),
      }));
      return { line1Bottom: line1.bottom, line2Top: line2.getBoundingClientRect().top, accentLines: line2.getClientRects().length, cards };
    });
    assert.equal(res.accentLines, 1, `Accent headline wrapped at width=${w}`);
    assert.ok(res.line2Top >= res.line1Bottom - 2);
    const tops = res.cards.map((c) => c.btnTop);
    assert.ok(Math.max(...tops) - Math.min(...tops) <= 2, `Pricing CTAs misaligned: ${tops.join(",")}`);
    for (const c of res.cards) assert.ok(c.allowanceBottom <= c.btnTop);
  });
  await ctx.close();
});

test("P08 & P10: WCAG AA contrast (>= 4.5:1 across 4 editions x 2 polarities) & engraving filter invariant", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(targetUrl, { waitUntil: "networkidle" });

  for (const edition of ["klein", "vermilion", "verdigris", "mezzotint"]) {
    await page.click(`[data-testid="edition-${edition}"]`);
    for (const theme of ["light", "dark"]) {
      if ((await page.getAttribute("html", "data-theme")) !== theme) await page.click('[data-testid="theme-toggle"]');
      await page.waitForTimeout(80);

      const samples = await page.evaluate(() => {
        const parseBgFromGradient = (bgImg) => [...bgImg.matchAll(/rgba?\([^)]+\)|#[0-9a-fA-F]{3,8}/g)][0]?.[0] || null;
        const effectiveBg = (el) => {
          let cur = el;
          while (cur) {
            const st = getComputedStyle(cur);
            const bg = st.backgroundColor;
            const m = bg.match(/rgba?\(\s*\d+,\s*\d+,\s*\d+(?:,\s*([0-9.]+))?\)/);
            if (m && (m[1] === undefined || Number(m[1]) > 0.85)) return bg;
            if (st.backgroundImage?.includes("linear-gradient")) {
              const gColor = parseBgFromGradient(st.backgroundImage);
              if (gColor) return gColor;
            }
            cur = cur.parentElement;
          }
          return getComputedStyle(document.body).backgroundColor;
        };
        const targets = [
          ".hero .btn-primary", ".price-card.featured .btn-ivory", ".segmented-btn.active",
          ".stage-chrome-status", ".unofficial-banner", ".hero-sub", "#features .section-subtitle",
          "#surfaces .section-subtitle", "#features .plate-folio", ".bento-folio", ".pricing-art-caption",
        ].map((sel) => {
          const el = document.querySelector(sel);
          return { sel, fg: getComputedStyle(el).color, bg: effectiveBg(el) };
        });
        const engravings = [...document.querySelectorAll(".atelier-engraving, .engraving-on-dark")].map((el) => ({
          cls: el.className, blend: getComputedStyle(el).mixBlendMode, filter: getComputedStyle(el).filter,
        }));
        return { targets, engravings };
      });

      for (const s of samples.targets) {
        const fg = parseRgb(s.fg), bg = parseRgb(s.bg);
        assert.ok(fg && bg, `Color parse error for ${s.sel} (${edition}/${theme})`);
        const ratio = contrastRatio(fg, bg);
        assert.ok(ratio >= 4.5, `WCAG AA contrast failure in ${edition}/${theme} for ${s.sel}: ${ratio.toFixed(2)} < 4.5 (${s.fg} on ${s.bg})`);
      }
      for (const eng of samples.engravings) {
        if (eng.cls.includes("engraving-on-dark") || theme === "dark") {
          assert.equal(eng.blend, "screen");
          assert.match(eng.filter, /grayscale\(1\).*invert\(1\)|invert\(1\).*grayscale\(1\)/);
        } else {
          assert.equal(eng.blend, "multiply");
        }
      }
    }
  }
  await ctx.close();
});

test(`P09: Theme toggle state machine, localStorage persistence & dark Surfaces sync (seed=${SEED})`, async () => {
  const rng = createRng(SEED ^ 0x909);
  for (const initSaved of [null, "light", "dark"]) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    if (initSaved !== null) {
      await ctx.addInitScript((val) => {
        if (!sessionStorage.getItem("__prop_init")) {
          sessionStorage.setItem("__prop_init", "1");
          localStorage.setItem("hermes-site-theme", val);
        }
      }, initSaved);
    }
    const page = await ctx.newPage();
    await page.goto(targetUrl, { waitUntil: "networkidle" });

    let expectedTheme = initSaved === "dark" ? "dark" : "light";
    const assertSynced = async (step) => {
      const actualTheme = await page.getAttribute("html", "data-theme");
      const src = await page.getAttribute('[data-testid="surfaces-web-img"]', "src");
      const stored = await page.evaluate(() => localStorage.getItem("hermes-site-theme"));
      assert.equal(actualTheme, expectedTheme, `Step ${step}: html[data-theme] mismatch`);
      const pattern = expectedTheme === "dark" ? /hero-app-dark(?:-[a-f0-9]+)?\.webp$/ : /hero-app-light(?:-[a-f0-9]+)?\.webp$/;
      assert.match(src || "", pattern, `Step ${step}: surfaces-web-img mismatch (${src})`);
      if (step > 0) assert.equal(stored, expectedTheme, `Step ${step}: localStorage mismatch`);
    };

    await assertSynced(0);
    const steps = randInt(rng, 4, 7);
    for (let s = 1; s <= steps; s++) {
      await page.click('[data-testid="theme-toggle"]');
      expectedTheme = expectedTheme === "dark" ? "light" : "dark";
      await assertSynced(s);
    }
    await page.reload({ waitUntil: "networkidle" });
    await assertSynced(99);
    await ctx.close();
  }

  // Edition state machine: invalid fallback -> reload persistence -> radiogroup keyboard nav -> cross-tab StorageEvent
  const edCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await edCtx.addInitScript(() => {
    if (!sessionStorage.getItem("__prop_ed_init")) {
      sessionStorage.setItem("__prop_ed_init", "1");
      localStorage.setItem("hermes-site-edition", "bogus");
    }
  });
  const edPage = await edCtx.newPage();
  await edPage.goto(targetUrl, { waitUntil: "networkidle" });
  assert.equal(await edPage.getAttribute("html", "data-edition"), "klein", "Invalid stored edition must fall back to klein");

  await edPage.click('[data-testid="edition-verdigris"]');
  assert.equal(await edPage.getAttribute("html", "data-edition"), "verdigris");
  assert.equal(await edPage.textContent("[data-edition-folio]"), "Verdigris Folio · Edition II");
  assert.equal(await edPage.evaluate(() => localStorage.getItem("hermes-site-edition")), "verdigris");
  await edPage.reload({ waitUntil: "networkidle" });
  assert.equal(await edPage.getAttribute("html", "data-edition"), "verdigris", "Selected edition must persist across reload");
  assert.equal(await edPage.getAttribute('[data-testid="edition-verdigris"]', "aria-checked"), "true");

  await edPage.focus('[data-testid="edition-verdigris"]');
  await edPage.keyboard.press("ArrowRight");
  assert.equal(await edPage.getAttribute("html", "data-edition"), "mezzotint");
  await edPage.keyboard.press("Home");
  assert.equal(await edPage.getAttribute("html", "data-edition"), "klein");
  await edPage.keyboard.press("End");
  assert.equal(await edPage.getAttribute("html", "data-edition"), "mezzotint");

  await edPage.evaluate(() => {
    window.dispatchEvent(new StorageEvent("storage", { key: "hermes-site-theme", newValue: "dark" }));
    window.dispatchEvent(new StorageEvent("storage", { key: "hermes-site-edition", newValue: "vermilion" }));
  });
  assert.equal(await edPage.getAttribute("html", "data-theme"), "dark", "Cross-tab storage event must sync theme");
  assert.equal(await edPage.getAttribute("html", "data-edition"), "vermilion", "Cross-tab storage event must sync edition");
  await edCtx.close();
});

test("P11: Visible image aspect-ratio preservation & explicit width/height attributes", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(targetUrl, { waitUntil: "networkidle" });

  for (const w of [390, 820, 1440]) {
    await page.setViewportSize({ width: w, height: 900 });
    for (const sel of ["#top", "#surfaces", "#pricing", "footer"]) {
      await page.locator(sel).scrollIntoViewIfNeeded();
      await page.waitForTimeout(180);
    }
    const imgs = await page.evaluate(() =>
      [...document.querySelectorAll("img")]
        .filter((img) => !img.closest("[hidden]") && !img.hasAttribute("hidden"))
        .map((img) => {
          const r = img.getBoundingClientRect();
          return {
            src: img.getAttribute("src"), hasDims: img.hasAttribute("width") && img.hasAttribute("height"),
            complete: img.complete, nw: img.naturalWidth, nh: img.naturalHeight, rw: r.width, rh: r.height,
            objectFit: getComputedStyle(img).objectFit,
          };
        }),
    );
    for (const img of imgs) {
      assert.ok(img.hasDims, `Missing width/height attrs on ${img.src}`);
      assert.ok(img.complete && img.nw > 0 && img.nh > 0, `Image broken at width=${w}: ${img.src}`);
      if (img.objectFit !== "contain") {
        const ratioErr = Math.abs((img.rw / img.rh) / (img.nw / img.nh) - 1);
        assert.ok(ratioErr <= 0.03, `Aspect distortion (${ratioErr.toFixed(3)}) on ${img.src} at width=${w}`);
      }
    }
  }
  await ctx.close();
});

test(`P12, P13 & P19: 40-step stateful fuzzing, single-origin, paint hygiene & clean re-init (seed=${SEED})`, async () => {
  const rng = createRng(SEED ^ 0x1213);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const origin = new URL(targetUrl).origin;
  const externalReqs = [], runtimeErrors = [];

  page.on("request", (req) => { if (!req.url().startsWith(origin) && !req.url().startsWith("data:")) externalReqs.push(req.url()); });
  page.on("pageerror", (err) => runtimeErrors.push(String(err)));
  page.on("console", (msg) => { if (msg.type() === "error") runtimeErrors.push(msg.text()); });

  await page.goto(targetUrl, { waitUntil: "networkidle" });
  assert.deepEqual(externalReqs, []);

  const hygiene = await page.evaluate(() => ({
    navBackdrop: getComputedStyle(document.querySelector(".navbar")).backdropFilter,
    surfBackdrop: getComputedStyle(document.querySelector(".surface-list")).backdropFilter,
    grainBg: getComputedStyle(document.body, "::before").backgroundImage,
    siteInit: document.documentElement.dataset.siteInit,
  }));
  assert.equal(hygiene.navBackdrop, "none");
  assert.equal(hygiene.surfBackdrop, "none");
  assert.ok(!hygiene.grainBg.includes("feTurbulence"));
  assert.equal(hygiene.siteInit, "1");

  const actions = [
    ...["demo", "light", "dark"].map((id) => ({ sel: `[data-testid="stage-tab-${id}"]` })),
    ...["inbox", "research", "sandbox"].map((id) => ({ sel: `[data-scenario-id="${id}"]`, needsDemo: true })),
    ...["1", "2", "3"].map((id) => ({ sel: `[data-scenario-panel]:not([hidden]) [data-action-id="${id}"]`, needsDemo: true })),
    ...["telegram", "discord", "slack", "whatsapp", "signal", "email"].map((id) => ({ sel: `[data-testid="gateway-channel-${id}"]` })),
    ...["MEMORY.md", "skills/deploy.md", "USER.md"].map((f) => ({ sel: `[data-testid="memory-file-${f}"]` })),
    ...["docker", "modal", "ssh", "singularity", "local"].map((id) => ({ sel: `[data-testid="sandbox-tab-${id}"]` })),
    ...["web", "desktop", "cli"].map((id) => ({ sel: `[data-testid="surface-tab-${id}"]` })),
    ...["klein", "vermilion", "verdigris", "mezzotint"].map((id) => ({ sel: `[data-testid="edition-${id}"]` })),
    { sel: '[data-testid="pricing-compare-toggle"]' },
    ...[0, 1, 2, 3, 4].map((i) => ({ sel: `[data-testid="faq-trigger-${i}"]` })),
  ];

  await forAll(40, () => pick(rng, actions), async (act) => {
    if (act.needsDemo && (await page.locator('[data-stage-panel="demo"]').isHidden())) await page.click('[data-testid="stage-tab-demo"]');
    await page.click(act.sel);
    const inv = await page.evaluate(() => {
      const checkGroup = (tabSel, panelSel, getTabId, panelKey) => {
        const activeTabs = [...document.querySelectorAll(`${tabSel}.active`)];
        const visiblePanels = [...document.querySelectorAll(panelSel)].filter((p) => !p.hidden && getComputedStyle(p).display !== "none");
        return { activeCount: activeTabs.length, visibleCount: visiblePanels.length, tabId: activeTabs[0] ? getTabId(activeTabs[0]) : null, panelId: visiblePanels[0]?.dataset[panelKey] || null };
      };
      const faqStates = [...document.querySelectorAll(".faq-item")].map((item) => ({
        open: item.classList.contains("open"),
        expanded: item.querySelector('[data-testid^="faq-trigger-"]').getAttribute("aria-expanded") === "true",
      }));
      const edBtns = [...document.querySelectorAll('[data-testid="edition-picker"] [data-edition-btn]')];
      const checkedEds = edBtns.filter((b) => b.classList.contains("active") && b.getAttribute("aria-checked") === "true");
      return {
        stage: checkGroup("[data-stage-tab]", "[data-stage-panel]", (el) => el.dataset.stageTab, "stagePanel"),
        sandbox: checkGroup('[data-testid^="sandbox-tab-"]', "[data-sandbox-panel]", (el) => el.getAttribute("data-testid").replace("sandbox-tab-", ""), "sandboxPanel"),
        surface: checkGroup('[data-testid^="surface-tab-"]', "[data-surface-panel]", (el) => el.getAttribute("data-testid").replace("surface-tab-", ""), "surfacePanel"),
        scenarios: checkGroup("[data-scenario-id]", "[data-scenario-panel]", (el) => el.dataset.scenarioId, "scenarioPanel"),
        faqStates,
        editionAttr: document.documentElement.getAttribute("data-edition"),
        checkedEdCount: checkedEds.length,
        checkedEdId: checkedEds[0]?.dataset.editionBtn || null,
        cmpExpanded: document.querySelector('[data-testid="pricing-compare-toggle"]').getAttribute("aria-expanded") === "true",
        cmpVisible: !document.querySelector('[data-testid="pricing-compare-table"]').hidden,
      };
    });
    for (const [name, g] of Object.entries({ stage: inv.stage, sandbox: inv.sandbox, surface: inv.surface, scenarios: inv.scenarios })) {
      assert.equal(g.activeCount, 1, `${name} activeCount`);
      assert.equal(g.visibleCount, 1, `${name} visibleCount`);
      assert.equal(g.tabId, g.panelId, `${name} tab/panel mismatch`);
    }
    assert.equal(inv.checkedEdCount, 1, "Expected exactly 1 checked desktop edition button");
    assert.equal(inv.editionAttr, inv.checkedEdId, "html[data-edition] must match checked edition button");
    assert.ok(inv.faqStates.filter((f) => f.open).length <= 1);
    for (const f of inv.faqStates) assert.equal(f.open, f.expanded);
    assert.equal(inv.cmpExpanded, inv.cmpVisible);
  });

  // P19: cleanup + re-init simulates React HMR cleanly without double binding
  await page.evaluate(() => {
    window.__hermesCleanup();
    window.__hermesInit();
    window.__hermesCleanup();
    window.__hermesInit();
  });
  const beforeTheme = await page.getAttribute("html", "data-theme");
  await page.click('[data-testid="theme-toggle"]');
  const afterTheme = await page.getAttribute("html", "data-theme");
  assert.notEqual(afterTheme, beforeTheme, "Theme toggle must flip cleanly after cleanup/re-init cycles");

  assert.deepEqual(runtimeErrors, [], `Runtime errors: ${runtimeErrors.join("; ")}`);
  await ctx.close();
});

test("P15: Deep subpath routes resolve root-anchored scripts, fonts & images without MIME errors (CE-2)", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 844 } });
  const page = await ctx.newPage();
  const origin = new URL(targetUrl).origin;
  const consoleErrs = [];
  page.on("console", (m) => { if (m.type() === "error") consoleErrs.push(m.text()); });

  await page.goto(`${origin}/subpath/nested`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);

  const heroNatW = await page.evaluate(() => document.querySelector(".hero-engraving").naturalWidth);
  assert.ok(heroNatW > 0, "Hero engraving failed to load on subpath");
  await page.click('[data-testid="theme-toggle"]');
  assert.equal(await page.getAttribute("html", "data-theme"), "dark", "JS module failed to hydrate on subpath");
  assert.deepEqual(consoleErrs, [], `Subpath console errors: ${consoleErrs.join("; ")}`);
  await ctx.close();
});

test("P16: Mobile drawer dismisses on Escape and desktop viewport resize (CE-3)", async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(targetUrl, { waitUntil: "networkidle" });

  await page.click("[data-mobile-menu-btn]");
  assert.equal(await page.locator("[data-mobile-drawer].open").isVisible(), true);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("[data-mobile-drawer].open").count(), 0, "Drawer must close on Escape");

  await page.click("[data-mobile-menu-btn]");
  assert.equal(await page.locator("[data-mobile-drawer].open").isVisible(), true);
  await page.setViewportSize({ width: 1280, height: 844 });
  await page.waitForTimeout(80);
  assert.equal(await page.locator("[data-mobile-drawer]").isVisible(), false, "Drawer stayed visible on desktop");
  assert.equal(await page.getAttribute("[data-mobile-menu-btn]", "aria-expanded"), "false");

  // Also check link click auto-close
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click("[data-mobile-menu-btn]");
  await page.click('[data-mobile-drawer] a[href="#pricing"]');
  assert.equal(await page.locator("[data-mobile-drawer].open").count(), 0);
  await ctx.close();
});

test("P17: WAI-ARIA tabs keyboard navigation, aria-controls, tabpanels & collapsed FAQ inertness (CE-5)", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(targetUrl, { waitUntil: "networkidle" });

  const structural = await page.evaluate(() => {
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    const missingControls = tabs.filter((t) => !t.hasAttribute("aria-controls")).length;
    const tabpanelCount = document.querySelectorAll('[role="tabpanel"]').length;
    const faqCollapsedInert = document.querySelectorAll(".faq-item")[1].querySelector(".faq-answer-wrap").inert;
    return { tabCount: tabs.length, missingControls, tabpanelCount, faqCollapsedInert };
  });
  assert.equal(structural.missingControls, 0, "Every role=tab must declare aria-controls");
  assert.ok(structural.tabpanelCount >= 13, `Expected tabpanels for tab groups, got ${structural.tabpanelCount}`);
  assert.equal(structural.faqCollapsedInert, true, "Collapsed FAQ panel must be inert");

  await page.click('[data-testid="faq-trigger-1"]');
  assert.equal(await page.evaluate(() => document.querySelectorAll(".faq-item")[1].querySelector(".faq-answer-wrap").inert), false);
  assert.equal(await page.evaluate(() => document.querySelectorAll(".faq-item")[0].querySelector(".faq-answer-wrap").inert), true);

  // Verify ArrowRight, ArrowLeft, End, Home on stage & sandbox tablists
  await page.focus('[data-testid="stage-tab-demo"]');
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("data-testid")), "stage-tab-light");
  assert.equal(await page.getAttribute('[data-testid="stage-tab-light"]', "aria-selected"), "true");
  await page.keyboard.press("End");
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("data-testid")), "stage-tab-dark");
  await page.keyboard.press("Home");
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("data-testid")), "stage-tab-demo");

  await page.focus('[data-testid="sandbox-tab-docker"]');
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("data-testid")), "sandbox-tab-modal");
  assert.equal(await page.getAttribute('[data-testid="sandbox-tab-modal"]', "aria-selected"), "true");
  await page.keyboard.press("ArrowLeft");
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("data-testid")), "sandbox-tab-docker");
  await ctx.close();
});

test("P18: Honest clipboard failure feedback & uniform sandbox copy testids (CE-6)", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(targetUrl, { waitUntil: "networkidle" });

  for (const id of ["docker", "modal", "ssh", "singularity", "local"]) {
    assert.equal(await page.locator(`[data-testid="sandbox-copy-${id}"]`).count(), 1, `Missing copy button testid for ${id}`);
  }

  await page.click('[data-testid="sandbox-tab-modal"]');
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: () => Promise.reject(new Error("Clipboard denied")) },
    });
  });
  await page.click('[data-testid="sandbox-copy-modal"]');
  await page.waitForTimeout(50);
  const label = (await page.textContent('[data-testid="sandbox-copy-modal"]'))?.trim();
  const hasFailedCls = await page.locator('[data-testid="sandbox-copy-modal"]').evaluate((el) => el.classList.contains("copy-failed"));
  assert.equal(label, "Copy failed");
  assert.equal(hasFailedCls, true);
  await ctx.close();
});
