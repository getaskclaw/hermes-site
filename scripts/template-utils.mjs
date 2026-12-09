export function injectTemplate(template, { css, appHtml, jsPath, assetMap = {} }) {
  // HTML5 raw-text <style> stops at </style regardless of backslash; \3c /style keeps CSS strings intact cleanly
  const safeCss = css.replace(/<\/style/gi, "\\3c /style");
  let out = template
    .replace("</head>", () => `    <style>${safeCss}</style>\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
    .replace('<script type="module" src="/src/main.tsx"></script>', () => `<script type="module" src="${jsPath}"></script>`);

  for (const [orig, hashed] of Object.entries(assetMap)) {
    out = out.split(orig).join(hashed);
  }
  return out;
}
