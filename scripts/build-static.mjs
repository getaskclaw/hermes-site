import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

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
  base: "./",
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

const css = fs.readFileSync(path.join(assetsDir, cssFile), "utf8").replaceAll("url(/fonts/", "url(./fonts/");
fs.unlinkSync(path.join(assetsDir, cssFile));

const html = fs.readFileSync(path.join(root, "index.html"), "utf8")
  .replace("</head>", `    <style>${css}</style>\n  </head>`)
  .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  .replace('<script type="module" src="/src/main.tsx"></script>', `<script type="module" src="./assets/${jsFile}"></script>`);
fs.writeFileSync(path.join(distDir, "index.html"), html, "utf8");
console.log(`Static build: dist/index.html (${(Buffer.byteLength(html) / 1024).toFixed(2)} KB) + assets/${jsFile} (${(fs.statSync(path.join(assetsDir, jsFile)).size / 1024).toFixed(2)} KB)`);
