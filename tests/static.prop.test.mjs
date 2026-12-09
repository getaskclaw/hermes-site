import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";
import { injectTemplate } from "../scripts/template-utils.mjs";
import { COMPARISON_ROWS, DEMO_SCENARIOS, FAQS, PRICING_TIERS, SANDBOX_BACKENDS } from "../src/data/content.ts";
import { createRng, forAll, pick, SEED } from "./prop-helpers.mjs";

const rootDir = path.resolve(import.meta.dirname, "..");

function extractVars(cssBlock) {
  return new Set([...cssBlock.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1]));
}

test("P01: CSS custom property totality & light/dark theme symmetry", () => {
  const tokensCss = fs.readFileSync(path.join(rootDir, "src/styles/tokens.css"), "utf8");
  const appCss = fs.readFileSync(path.join(rootDir, "src/styles/app.css"), "utf8");

  const darkIdx = tokensCss.indexOf('html[data-theme="dark"]');
  assert.ok(darkIdx > 0, "Dark theme block must exist in tokens.css");

  const rootSection = tokensCss.slice(0, darkIdx);
  const darkSection = tokensCss.slice(darkIdx);
  const lightVars = extractVars(rootSection);
  const darkVars = extractVars(darkSection);
  const allDefined = new Set([...lightVars, ...darkVars]);

  const componentDir = path.join(rootDir, "src/components");
  const filesToScan = [appCss, ...fs.readdirSync(componentDir).map((f) => fs.readFileSync(path.join(componentDir, f), "utf8"))];
  for (const content of filesToScan) {
    for (const [, name] of content.matchAll(/var\(\s*(--[a-z0-9-]+)\s*[,)]/gi)) {
      assert.ok(allDefined.has(name), `Undefined CSS custom property referenced: ${name}`);
    }
  }

  const lightThemeBlock = rootSection.slice(rootSection.indexOf('html[data-theme="light"]'));
  for (const token of extractVars(lightThemeBlock)) {
    if (token === "color-scheme") continue;
    assert.ok(darkVars.has(token), `Theme token ${token} defined in light theme is missing in dark theme`);
  }

  for (const ed of ["vermilion", "verdigris", "mezzotint"]) {
    const lightRe = new RegExp(`html\\[data-edition="${ed}"\\]\\s*\\{([\\s\\S]*?)\\}`);
    const darkRe = new RegExp(`html\\[data-edition="${ed}"\\]\\[data-theme="dark"\\]\\s*\\{([\\s\\S]*?)\\}`);
    const lightM = tokensCss.match(lightRe);
    const darkM = tokensCss.match(darkRe);
    assert.ok(lightM, `Missing light edition block for ${ed}`);
    assert.ok(darkM, `Missing dark edition block for ${ed}`);
    for (const token of [...extractVars(lightM[1]), ...extractVars(darkM[1])]) {
      assert.ok(allDefined.has(token), `Edition ${ed} overrides unknown token ${token}`);
    }
  }
});

test("P02: Public repo hygiene scanner (with positive-control self-test)", () => {
  const forbidden = [
    { name: "home-dir-path", re: /\/(home|Users)\/[a-z0-9._-]+\//i },
    { name: "webroot-fs-path", re: /\/var\/www\//i },
    { name: "raw-ipv4-literal", re: /\b(?:10\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}|192\.168\.\d{1,3}|198\.51\.100)\.\d{1,3}\b/ },
    { name: "private-key-header", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  ];

  const samples = [
    ["/", "home", "/alice/proj"].join(""),
    ["/", "var", "/www/app"].join(""),
    ["198", ".51", ".100", ".42"].join(""),
    ["-----BEGIN ", "OPENSSH ", "PRIVATE KEY-----"].join(""),
  ];
  forbidden.forEach(({ name, re }, i) => {
    assert.match(samples[i], re, `Positive control failed: ${name} scanner did not match synthetic sample`);
  });

  const tracked = execFileSync("git", ["-C", rootDir, "ls-files"], { encoding: "utf8" })
    .trim()
    .split("\n")
    .filter((f) => /\.(?:ts|tsx|js|mjs|css|html|json|md|svg)$/i.test(f));

  assert.ok(tracked.length > 0, "Expected tracked text files from git ls-files");

  for (const rel of tracked) {
    const body = fs.readFileSync(path.join(rootDir, rel), "utf8");
    for (const { name, re } of forbidden) {
      assert.doesNotMatch(body, re, `Hygiene leak (${name}) detected in tracked file ${rel}`);
    }
  }
});

test("P03: Build artifacts pre-rendered, inlined CSS, content-hashed WebPs & <15KB JS budget (CE-8)", () => {
  const distDir = path.join(rootDir, "dist");
  const htmlPath = path.join(distDir, "index.html");
  assert.ok(fs.existsSync(htmlPath), "dist/index.html missing — run npm run build first");
  const html = fs.readFileSync(htmlPath, "utf8");

  assert.match(html, /<h1[^>]*class="hero-title"/, "dist/index.html must contain pre-rendered hero <h1>");
  assert.match(html, /<style>[\s\S]+<\/style>/, "dist/index.html must inline compiled stylesheet");
  assert.doesNotMatch(html, /<link[^>]+rel=["']stylesheet["']/i, "dist/index.html must not ship external stylesheet links");
  assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/i, "No third-party font URLs allowed");
  assert.doesNotMatch(html, /feTurbulence/i, "Expensive SVG feTurbulence filter must not be shipped");

  const assetsDir = path.join(distDir, "assets");
  const clientJsFiles = fs.readdirSync(assetsDir).filter((f) => /^client-.*\.js$/.test(f));
  assert.equal(clientJsFiles.length, 1, `Expected 1 client-*.js bundle, found: ${clientJsFiles.join(", ")}`);
  const jsBuf = fs.readFileSync(path.join(assetsDir, clientJsFiles[0]), "utf8");
  assert.ok(Buffer.byteLength(jsBuf) < 15 * 1024, `Client JS bundle exceeds 15KB budget: ${Buffer.byteLength(jsBuf)} bytes`);
  assert.doesNotMatch(jsBuf, /react\.production|createRoot/, "Client JS bundle must remain React-free");

  // All asset/font paths in built HTML must be root-anchored (CE-2) and WebPs must be content-hashed (CE-8)
  assert.doesNotMatch(html, /["']\.\/(?:assets|fonts)\//, "Built HTML must not contain relative ./assets/ or ./fonts/ paths");
  const assetRefs = new Set([...html.matchAll(/["'(](\/(?:assets|fonts)\/[^"')]+)["')]/g)].map((m) => m[1]));
  assert.ok(assetRefs.size >= 8, `Expected root-anchored asset & font references in dist/index.html, got ${assetRefs.size}`);
  for (const ref of assetRefs) {
    if (ref.endsWith(".webp")) {
      assert.match(ref, /\/assets\/[a-z0-9-]+-[a-f0-9]{8}\.webp$/, `Un-hashed WebP reference found: ${ref}`);
    }
    const target = path.join(distDir, ref.slice(1));
    assert.ok(fs.existsSync(target), `Referenced asset missing from dist/: ${ref}`);
    assert.ok(fs.statSync(target).size > 0, `Referenced asset is empty: ${ref}`);
  }
});

test("P04: Unofficial provenance, billing clarity, ambiguity exclusions & pre-rendered panel completeness", () => {
  const html = fs.readFileSync(path.join(rootDir, "dist/index.html"), "utf8");
  const contentTs = fs.readFileSync(path.join(rootDir, "src/data/content.ts"), "utf8");

  assert.match(html, /Unofficial Site/i);
  assert.match(html, /https:\/\/hermesagent\.com\//);
  assert.match(html, /No card required/i);
  assert.match(html, /Optional PAYG/i);

  const ossBannerMatch = html.match(/<div class="oss-banner">[\s\S]*?<\/footer>/);
  assert.ok(ossBannerMatch, "Expected oss-banner section in dist/index.html");
  assert.doesNotMatch(ossBannerMatch[0].split("<footer")[0], /manage-subscription/, "Self-host banner must not mix subscription billing link");

  for (const banned of [/never forgets/i, /cron jobs run offline/i, /state never deleted/i]) {
    assert.doesNotMatch(html, banned, `Ambiguous phrasing ${banned} found in built HTML`);
    assert.doesNotMatch(contentTs, banned, `Ambiguous phrasing ${banned} found in content.ts`);
  }

  for (const s of DEMO_SCENARIOS) {
    assert.ok(html.includes(`data-scenario-panel="${s.id}"`), `Missing pre-rendered scenario panel: ${s.id}`);
  }
  for (const b of SANDBOX_BACKENDS) {
    assert.ok(html.includes(`data-sandbox-panel="${b.id}"`), `Missing pre-rendered sandbox panel: ${b.id}`);
  }
  for (const t of PRICING_TIERS) {
    assert.ok(html.includes(t.ctaLabel), `Missing pricing tier CTA: ${t.ctaLabel}`);
  }
  for (const row of COMPARISON_ROWS) {
    assert.ok(html.includes(row.label), `Missing comparison row: ${row.label}`);
  }
  FAQS.forEach((f, idx) => {
    assert.ok(html.includes(`data-testid="faq-trigger-${idx}"`), `Missing FAQ trigger ${idx}: ${f.q}`);
  });
});

test(`P14: injectTemplate preserves special $ patterns & escapes </style> verbatim (CE-1, seed=${SEED})`, async () => {
  const rng = createRng(SEED ^ 0x1414);
  const tokens = ["$$", "$&", "$'", "$`", "$1", "$99", "</style>", "</Style>", "<div>ok</div>"];
  const tpl = '<html><head>\n</head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>';

  await forAll(25, () => {
    const htmlParts = Array.from({ length: 4 }, () => pick(rng, tokens)).join(" ");
    const cssParts = `body::after{content:"${pick(rng, tokens)} ${pick(rng, tokens)}"}`;
    return { appHtml: `<section>${htmlParts}</section>`, css: cssParts, jsPath: "/assets/client-deadbeef.js" };
  }, (input) => {
    const out = injectTemplate(tpl, { ...input, assetMap: {} });
    assert.ok(out.includes(`<div id="root">${input.appHtml}</div>`), "appHtml corrupted by replacement metacharacters");
    const head = out.slice(0, out.indexOf("</head>"));
    assert.equal((head.match(/<\/style>/gi) || []).length, 1, "Unescaped </style> breakout inside inlined <head> CSS");
    assert.ok(out.includes(`src="${input.jsPath}"`), "Missing rewritten module script path");
  });
});
