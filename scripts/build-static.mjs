import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { injectTemplate } from "./template-utils.mjs";

const root = path.resolve(import.meta.dirname, "..");
const ssrDir = path.join(root, ".vite-ssr");
const distDir = path.join(root, "dist");

fs.rmSync(ssrDir, { recursive: true, force: true });
await build({
  root,
  logLevel: "silent",
  build: { outDir: ".vite-ssr", emptyOutDir: true, ssr: "src/entry-server.tsx", rollupOptions: { output: { entryFileNames: "entry-server.mjs" } } },
});
const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.mjs")).href);
const appHtml = render();
fs.rmSync(ssrDir, { recursive: true, force: true });

fs.rmSync(distDir, { recursive: true, force: true });
await build({
  root,
  base: "/",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: { input: path.join(root, "src/client.ts"), output: { entryFileNames: "assets/client-[hash].js", assetFileNames: "assets/[name]-[hash][extname]" } },
  },
});

const assetsDir = path.join(distDir, "assets");
const files = fs.readdirSync(assetsDir);
const cssFile = files.find((f) => f.startsWith("client-") && f.endsWith(".css"));
const jsFile = files.find((f) => f.startsWith("client-") && f.endsWith(".js"));
if (!cssFile || !jsFile) throw new Error(`Missing client bundle in ${assetsDir}`);

// Content-hash static WebP images so HTML & CDN binaries flip atomically
const assetMap = {};
for (const f of files.filter((name) => name.endsWith(".webp"))) {
  const fullPath = path.join(assetsDir, f);
  const hash8 = crypto.createHash("sha256").update(fs.readFileSync(fullPath)).digest("hex").slice(0, 8);
  const hashedName = f.replace(/\.webp$/, `-${hash8}.webp`);
  fs.renameSync(fullPath, path.join(assetsDir, hashedName));
  assetMap[`/assets/${f}`] = `/assets/${hashedName}`;
}

const css = fs.readFileSync(path.join(assetsDir, cssFile), "utf8");
fs.unlinkSync(path.join(assetsDir, cssFile));

const html = injectTemplate(fs.readFileSync(path.join(root, "index.html"), "utf8"), {
  css,
  appHtml,
  jsPath: `/assets/${jsFile}`,
  assetMap,
});
fs.writeFileSync(path.join(distDir, "index.html"), html, "utf8");
console.log(`Static build: dist/index.html (${(Buffer.byteLength(html) / 1024).toFixed(2)} KB) + assets/${jsFile} (${(fs.statSync(path.join(assetsDir, jsFile)).size / 1024).toFixed(2)} KB)`);
