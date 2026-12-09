export const SEED = Number(process.env.PROP_SEED || 20261209) >>> 0;

export function createRng(seed = SEED) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

export function sampleViewports(rng, randomCount, minW, maxW, anchors = []) {
  const widths = new Set(anchors);
  while (widths.size < anchors.length + randomCount) {
    widths.add(randInt(rng, minW, maxW));
  }
  return [...widths].sort((a, b) => a - b);
}

export async function forAll(trials, gen, check) {
  for (let i = 0; i < trials; i++) {
    const input = gen(i);
    try {
      await check(input, i);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      throw new Error(`Property failed (seed=${SEED}, trial=${i}, input=${JSON.stringify(input)}): ${msg}`, {
        cause: err,
      });
    }
  }
}

export function parseRgb(cssColor) {
  const m = cssColor.match(/rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(?:\s*,\s*(\d+(?:\.\d+)?))?\s*\)/i);
  if (!m) return null;
  return {
    r: Number(m[1]),
    g: Number(m[2]),
    b: Number(m[3]),
    a: m[4] === undefined ? 1 : Number(m[4]),
  };
}

function channelLum(v) {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance({ r, g, b }) {
  return 0.2126 * channelLum(r) + 0.7152 * channelLum(g) + 0.0722 * channelLum(b);
}

export function contrastRatio(fg, bg) {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
