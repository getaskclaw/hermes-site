import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";
import { COMPARISON_ROWS, DEMO_SCENARIOS, FAQS, PRICING_TIERS, SANDBOX_BACKENDS } from "../src/data/content.ts";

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

  // Every var(--x) in app.css and components must be defined
  const componentDir = path.join(rootDir, "src/components");
  const filesToScan = [appCss, ...fs.readdirSync(componentDir).map((f) => fs.readFileSync(path.join(componentDir, f), "utf8"))];
  for (const content of filesToScan) {
    for (const [, name] of content.matchAll(/var\(\s*(--[a-z0-9-]+)\s*[,)]/gi)) {
      assert.ok(allDefined.has(name), `Undefined CSS custom property referenced: ${name}`);
    }
  }

  // Every non-font token defined in light palette block must have a matching override in dark mode
  const lightThemeBlock = rootSection.slice(rootSection.indexOf('html[data-theme="light"]'));
  for (const token of extractVars(lightThemeBlock)) {
    if (token === "color-scheme") continue;
    assert.ok(darkVars.has(token), `Theme token ${token} defined in light theme is missing in dark theme`);
  }
});

test("P02: Public repo hygiene scanner (with positive-control self-test)", () => {
  const forbidden = [
    { name: "home-dir-path", re: /\/(home|Users)\/[a-z0-9._-]+\//i },
    { name: "webroot-fs-path", re: /\/var\/www\//i },
    { name: "raw-ipv4-literal", re: /\b(?:10\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}|192\.168\.\d{1,3}|198\.51\.100)\.\d{1,3}\b/ },
    { name: "private-key-header", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  ];

  // Positive control (dynamically joined so no literal trigger resides in source)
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

test("P03: Build artifacts pre-rendered, inlined CSS, zero third-party fonts/SVG noise, and <15KB JS budget", () => {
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

  // Every ./assets/... and ./fonts/... URL referenced in dist/index.html must exist on disk
  const assetRefs = new Set([...html.matchAll(/["'(](\.\/(?:assets|fonts)\/[^"')]+)["')]/g)].map((m) => m[1]));
  assert.ok(assetRefs.size >= 6, `Expected local asset & font references in dist/index.html, got ${assetRefs.size}`);
  for (const rel of assetRefs) {
    const target = path.join(distDir, rel.replace(/^\.\//, ""));
    assert.ok(fs.existsSync(target), `Referenced asset missing from dist/: ${rel}`);
    assert.ok(fs.statSync(target).size > 0, `Referenced asset is empty: ${rel}`);
  }
});

test("P04: Unofficial provenance, billing clarity, ambiguity exclusions & pre-rendered panel completeness", () => {
  const html = fs.readFileSync(path.join(rootDir, "dist/index.html"), "utf8");
  const contentTs = fs.readFileSync(path.join(rootDir, "src/data/content.ts"), "utf8");

  assert.match(html, /Unofficial Site/i);
  assert.match(html, /https:\/\/hermesagent\.com\//);
  assert.match(html, /No card required/i);
  assert.match(html, /Optional PAYG/i);

  // Self-host banner must NOT link to Nous Portal subscription management
  const ossBannerMatch = html.match(/<div class="oss-banner">[\s\S]*?<\/footer>/);
  assert.ok(ossBannerMatch, "Expected oss-banner section in dist/index.html");
  assert.doesNotMatch(ossBannerMatch[0].split("<footer")[0], /manage-subscription/, "Self-host banner must not mix subscription billing link");

  // Unbounded/ambiguous claims banned after gpt-6.2-astra audit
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
