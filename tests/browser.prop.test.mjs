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
    const rel = cleanPath === "/" ? "index.html" : cleanPath.replace(/^\/+/, "");
    const abs = path.resolve(distDir, rel);
    if (!abs.startsWith(distDir) || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
      res.writeHead(404).end("Not found");
      return;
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
  const desktopWidths = sampleViewports(rng, 2, 641, 1920, [641, 1080, 1440]);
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
        return { id, left: r.left, right: r.right, width: r.width };
      });
      return { overflowX, vw, cliDisplay, mobileCliDisplay, bannerVisible: bannerRect.height > 10 && bannerRect.top >= 0, hasOfficialLink: Boolean(bannerLink), seg, tabs };
    });

    assert.equal(res.overflowX, 0, `Horizontal overflow at width=${w}: ${res.overflowX}px`);
    assert.ok(res.bannerVisible && res.hasOfficialLink, `Unofficial banner broken at width=${w}`);
    if (w <= 640) {
      assert.equal(res.cliDisplay, "none", `Desktop CLI bar must be hidden at width=${w}`);
      assert.notEqual(res.mobileCliDisplay, "none", `Mobile CLI jump link must be visible at width=${w}`);
    } else {
      assert.notEqual(res.cliDisplay, "none", `Desktop CLI bar must be visible at width=${w}`);
      assert.equal(res.mobileCliDisplay, "none", `Mobile CLI jump link must be hidden at width=${w}`);
    }

    for (let i = 0; i < res.tabs.length; i++) {
      const t = res.tabs[i];
      assert.ok(t.left >= res.seg.left - 1 && t.right <= res.seg.right + 1, `${t.id} clipped container at width=${w}`);
      assert.ok(t.left >= 0 && t.right <= w, `${t.id} outside viewport at width=${w}`);
      if (i > 0) assert.ok(res.tabs[i - 1].right <= t.left + 1, `${t.tabs?.[i - 1]?.id || res.tabs[i - 1].id} overlaps ${t.id} at width=${w}`);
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
      const accentLines = line2.getClientRects().length;
      const line2Rect = line2.getBoundingClientRect();
      const cards = [...document.querySelectorAll(".price-card")].map((c) => ({
        btnTop: Math.round(c.querySelector(".btn").getBoundingClientRect().top),
        allowanceBottom: Math.round(c.querySelector(".price-allowance").getBoundingClientRect().bottom),
      }));
      return { line1Bottom: line1.bottom, line2Top: line2Rect.top, accentLines, cards };
    });
    assert.equal(res.accentLines, 1, `Accent headline should stay on 1 line at width=${w}`);
    assert.ok(res.line2Top >= res.line1Bottom - 2, `Second hero line overlaps first at width=${w}`);
    const tops = res.cards.map((c) => c.btnTop);
    assert.ok(Math.max(...tops) - Math.min(...tops) <= 2, `Pricing CTAs misaligned at width=${w}: ${tops.join(",")}`);
    for (const c of res.cards) {
      assert.ok(c.allowanceBottom <= c.btnTop, `Allowance must sit above CTA at width=${w}`);
    }
  });
  await ctx.close();
});

test("P08 & P10: WCAG AA contrast (>= 4.5:1) & dark-mode cyanotype engraving blend/filter invariant", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(targetUrl, { waitUntil: "networkidle" });

  for (const theme of ["light", "dark"]) {
    const currentTheme = await page.getAttribute("html", "data-theme");
    if (currentTheme !== theme) await page.click('[data-testid="theme-toggle"]');
    await page.waitForTimeout(100);

    const samples = await page.evaluate(() => {
      function parseBgFromGradient(bgImg) {
        const matches = [...bgImg.matchAll(/rgba?\([^)]+\)|#[0-9a-fA-F]{3,8}/g)];
        return matches[0]?.[0] || null;
      }
      function effectiveBg(el) {
        let cur = el;
        while (cur) {
          const st = getComputedStyle(cur);
          const bg = st.backgroundColor;
          const m = bg.match(/rgba?\(\s*\d+,\s*\d+,\s*\d+(?:,\s*([0-9.]+))?\)/);
          if (m && (m[1] === undefined || Number(m[1]) > 0.85)) return bg;
          if (st.backgroundImage && st.backgroundImage.includes("linear-gradient")) {
            const gColor = parseBgFromGradient(st.backgroundImage);
            if (gColor) return gColor;
          }
          cur = cur.parentElement;
        }
        return getComputedStyle(document.body).backgroundColor;
      }
      const targets = [
        ".hero .btn-primary",
        ".price-card.featured .btn-ivory",
        ".segmented-btn.active",
        ".unofficial-banner",
        ".hero-sub",
        "#features .section-subtitle",
        "#surfaces .section-subtitle",
      ].map((sel) => {
        const el = document.querySelector(sel);
        return { sel, fg: getComputedStyle(el).color, bg: effectiveBg(el) };
      });

      const engravings = [...document.querySelectorAll(".atelier-engraving, .engraving-on-dark")].map((el) => ({
        cls: el.className,
        blend: getComputedStyle(el).mixBlendMode,
        filter: getComputedStyle(el).filter,
      }));
      return { targets, engravings };
    });

    for (const s of samples.targets) {
      const fg = parseRgb(s.fg);
      const bg = parseRgb(s.bg);
      assert.ok(fg && bg, `Failed parsing colors for ${s.sel} in ${theme}: fg=${s.fg} bg=${s.bg}`);
      const ratio = contrastRatio(fg, bg);
      assert.ok(ratio >= 4.5, `WCAG AA contrast failure in ${theme} for ${s.sel}: ${ratio.toFixed(2)} < 4.5 (${s.fg} on ${s.bg})`);
    }

    for (const eng of samples.engravings) {
      if (eng.cls.includes("engraving-on-dark") || theme === "dark") {
        assert.equal(eng.blend, "screen", `Expected screen blend on dark/Klein for ${eng.cls}`);
        assert.match(eng.filter, /grayscale\(1\).*invert\(1\)|invert\(1\).*grayscale\(1\)/, `Dark cyanotype filter missing luminance normalization: ${eng.filter}`);
      } else {
        assert.equal(eng.blend, "multiply", `Expected multiply blend on light ground for ${eng.cls}`);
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
      assert.ok(src?.includes(expectedTheme === "dark" ? "hero-app-dark.webp" : "hero-app-light.webp"), `Step ${step}: surfaces-web-img mismatch (${src})`);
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
          const st = getComputedStyle(img);
          return {
            src: img.getAttribute("src"),
            hasDims: img.hasAttribute("width") && img.hasAttribute("height"),
            complete: img.complete,
            nw: img.naturalWidth,
            nh: img.naturalHeight,
            rw: r.width,
            rh: r.height,
            objectFit: st.objectFit,
          };
        }),
    );
    for (const img of imgs) {
      assert.ok(img.hasDims, `Missing explicit width/height attrs on ${img.src}`);
      assert.ok(img.complete && img.nw > 0 && img.nh > 0, `Image failed to load at width=${w}: ${img.src}`);
      if (img.objectFit !== "contain") {
        const ratioErr = Math.abs((img.rw / img.rh) / (img.nw / img.nh) - 1);
        assert.ok(ratioErr <= 0.03, `Aspect ratio distortion (${ratioErr.toFixed(3)}) on ${img.src} at width=${w}`);
      }
    }
  }
  await ctx.close();
});

test(`P12 & P13: 40-step stateful fuzzing, single-origin network, paint hygiene & initSite idempotency (seed=${SEED})`, async () => {
  const rng = createRng(SEED ^ 0x1213);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const origin = new URL(targetUrl).origin;
  const externalReqs = [];
  const runtimeErrors = [];

  page.on("request", (req) => {
    if (!req.url().startsWith(origin) && !req.url().startsWith("data:")) externalReqs.push(req.url());
  });
  page.on("pageerror", (err) => runtimeErrors.push(String(err)));
  page.on("console", (msg) => {
    if (msg.type() === "error") runtimeErrors.push(msg.text());
  });

  await page.goto(targetUrl, { waitUntil: "networkidle" });

  // P13 hygiene checks
  assert.deepEqual(externalReqs, [], `Third-party origin requests detected: ${externalReqs.join(", ")}`);
  const hygiene = await page.evaluate(() => ({
    navBackdrop: getComputedStyle(document.querySelector(".navbar")).backdropFilter,
    surfBackdrop: getComputedStyle(document.querySelector(".surface-list")).backdropFilter,
    grainBg: getComputedStyle(document.body, "::before").backgroundImage,
    siteInit: document.documentElement.dataset.siteInit,
  }));
  assert.equal(hygiene.navBackdrop, "none");
  assert.equal(hygiene.surfBackdrop, "none");
  assert.ok(!hygiene.grainBg.includes("feTurbulence"), "body::before must not use SVG feTurbulence");
  assert.equal(hygiene.siteInit, "1");

  // P12 randomized stateful action fuzzing
  const actions = [
    ...["demo", "light", "dark"].map((id) => ({ sel: `[data-testid="stage-tab-${id}"]` })),
    ...["inbox", "research", "sandbox"].map((id) => ({ sel: `[data-scenario-id="${id}"]`, needsDemo: true })),
    ...["1", "2", "3"].map((id) => ({ sel: `[data-scenario-panel]:not([hidden]) [data-action-id="${id}"]`, needsDemo: true })),
    ...["telegram", "discord", "slack", "whatsapp", "signal", "email"].map((id) => ({ sel: `[data-testid="gateway-channel-${id}"]` })),
    ...["MEMORY.md", "skills/deploy.md", "USER.md"].map((f) => ({ sel: `[data-testid="memory-file-${f}"]` })),
    ...["docker", "modal", "ssh", "singularity", "local"].map((id) => ({ sel: `[data-testid="sandbox-tab-${id}"]` })),
    ...["web", "desktop", "cli"].map((id) => ({ sel: `[data-testid="surface-tab-${id}"]` })),
    { sel: '[data-testid="pricing-compare-toggle"]' },
    ...[0, 1, 2, 3, 4].map((i) => ({ sel: `[data-testid="faq-trigger-${i}"]` })),
  ];

  await forAll(40, () => pick(rng, actions), async (act) => {
    if (act.needsDemo && (await page.locator('[data-stage-panel="demo"]').isHidden())) {
      await page.click('[data-testid="stage-tab-demo"]');
    }
    await page.click(act.sel);
    const inv = await page.evaluate(() => {
      const checkGroup = (tabSel, panelSel, getTabId, panelKey) => {
        const activeTabs = [...document.querySelectorAll(`${tabSel}.active`)];
        const visiblePanels = [...document.querySelectorAll(panelSel)].filter((p) => !p.hidden && getComputedStyle(p).display !== "none");
        return {
          activeCount: activeTabs.length,
          visibleCount: visiblePanels.length,
          tabId: activeTabs[0] ? getTabId(activeTabs[0]) : null,
          panelId: visiblePanels[0]?.dataset[panelKey] || null,
        };
      };
      const stage = checkGroup("[data-stage-tab]", "[data-stage-panel]", (el) => el.dataset.stageTab, "stagePanel");
      const sandbox = checkGroup('[data-testid^="sandbox-tab-"]', "[data-sandbox-panel]", (el) => el.getAttribute("data-testid").replace("sandbox-tab-", ""), "sandboxPanel");
      const surface = checkGroup('[data-testid^="surface-tab-"]', "[data-surface-panel]", (el) => el.getAttribute("data-testid").replace("surface-tab-", ""), "surfacePanel");
      const scenarios = checkGroup("[data-scenario-id]", "[data-scenario-panel]", (el) => el.dataset.scenarioId, "scenarioPanel");

      const faqStates = [...document.querySelectorAll(".faq-item")].map((item) => ({
        open: item.classList.contains("open"),
        expanded: item.querySelector('[data-testid^="faq-trigger-"]').getAttribute("aria-expanded") === "true",
      }));
      const cmpExpanded = document.querySelector('[data-testid="pricing-compare-toggle"]').getAttribute("aria-expanded") === "true";
      const cmpVisible = !document.querySelector('[data-testid="pricing-compare-table"]').hidden;
      return { stage, sandbox, surface, scenarios, faqStates, cmpExpanded, cmpVisible };
    });

    for (const [name, g] of Object.entries({ stage: inv.stage, sandbox: inv.sandbox, surface: inv.surface, scenarios: inv.scenarios })) {
      assert.equal(g.activeCount, 1, `${name}: expected 1 active tab, got ${g.activeCount}`);
      assert.equal(g.visibleCount, 1, `${name}: expected 1 visible panel, got ${g.visibleCount}`);
      assert.equal(g.tabId, g.panelId, `${name}: active tab (${g.tabId}) != visible panel (${g.panelId})`);
    }
    assert.ok(inv.faqStates.filter((f) => f.open).length <= 1, "Multiple FAQ items open simultaneously");
    for (const f of inv.faqStates) assert.equal(f.open, f.expanded, "FAQ aria-expanded out of sync");
    assert.equal(inv.cmpExpanded, inv.cmpVisible, "Pricing compare aria-expanded out of sync");
  });

  // Mobile drawer open -> nav link click auto-close
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click("[data-mobile-menu-btn]");
  assert.equal(await page.locator("[data-mobile-drawer].open").count(), 1);
  await page.click('[data-mobile-drawer] a[href="#pricing"]');
  assert.equal(await page.locator("[data-mobile-drawer].open").count(), 0);

  assert.deepEqual(runtimeErrors, [], `Runtime console/page errors: ${runtimeErrors.join("; ")}`);
  await ctx.close();
});
