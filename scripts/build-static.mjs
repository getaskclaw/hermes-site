import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const rootDir = path.resolve(import.meta.dirname, "..");
const ssrOutDir = path.join(rootDir, ".vite-ssr");
const distDir = path.join(rootDir, "dist");

async function main() {
  // 1. Pre-render HTML via Vite SSR build of App
  fs.rmSync(ssrOutDir, { recursive: true, force: true });
  await build({
    root: rootDir,
    logLevel: "silent",
    build: {
      outDir: ".vite-ssr",
      emptyOutDir: true,
      ssr: "src/entry-server.tsx",
      rollupOptions: {
        output: {
          entryFileNames: "entry-server.mjs",
        },
      },
    },
  });

  const { render } = await import(pathToFileURL(path.join(ssrOutDir, "entry-server.mjs")).href);
  const appHtml = render();
  fs.rmSync(ssrOutDir, { recursive: true, force: true });

  // 2. Build ultra-lean native TS client + minified CSS bundle (copies public/ to dist/)
  fs.rmSync(distDir, { recursive: true, force: true });
  await build({
    root: rootDir,
    base: "./",
    build: {
      outDir: "dist",
      emptyOutDir: true,
      assetsInlineLimit: 0,
      rollupOptions: {
        input: path.join(rootDir, "src/client.ts"),
        output: {
          entryFileNames: "assets/client-[hash].js",
          assetFileNames: "assets/[name]-[hash][extname]",
        },
      },
    },
  });

  // 3. Inline minified CSS + inject pre-rendered HTML directly into dist/index.html
  const assetsDir = path.join(distDir, "assets");
  const assetFiles = fs.readdirSync(assetsDir);
  const cssFile = assetFiles.find((f) => f.startsWith("client-") && f.endsWith(".css"));
  const jsFile = assetFiles.find((f) => f.startsWith("client-") && f.endsWith(".js"));
  if (!cssFile || !jsFile) {
    throw new Error(`Missing built client asset files in ${assetsDir}: ${assetFiles.join(", ")}`);
  }

  const rawCss = fs.readFileSync(path.join(assetsDir, cssFile), "utf8");
  const inlinedCss = rawCss.replaceAll("url(/fonts/", "url(./fonts/");
  fs.unlinkSync(path.join(assetsDir, cssFile));

  const templateHtml = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
  const finalHtml = templateHtml
    .replace("</head>", `    <style>${inlinedCss}</style>\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    .replace(
      '<script type="module" src="/src/main.tsx"></script>',
      `<script type="module" src="./assets/${jsFile}"></script>`,
    );

  fs.writeFileSync(path.join(distDir, "index.html"), finalHtml, "utf8");

  const htmlKb = (Buffer.byteLength(finalHtml) / 1024).toFixed(2);
  const jsKb = (fs.statSync(path.join(assetsDir, jsFile)).size / 1024).toFixed(2);
  console.log(`Static build complete: dist/index.html (${htmlKb} KB, CSS inlined) + assets/${jsFile} (${jsKb} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
