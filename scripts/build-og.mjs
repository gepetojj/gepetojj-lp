// Builds public/og-image.png (1200×630) from the hero: the name, the one-ink
// portrait and the laço on the ember field. One image serves the three
// languages, so it carries no sentence.
// Needs Google Chrome and network access (fonts).
// Usage: node scripts/build-og.mjs
import { readFile } from "node:fs/promises";

import { chromium } from "playwright";
import sharp from "sharp";

const OUT = "public/og-image.png";
const WIDTH = 1200;
const HEIGHT = 630;
const STROKE = 19;
// half the dither file, so each of its cells lands on one whole pixel
const FIGURE = { x: 366, y: 110, size: 520 };

const tokens = await readFile("src/styles/tokens.css", "utf8");
const token = (name) => {
	const value = tokens.match(new RegExp(`--color-${name}:\\s*([^;]+);`))?.[1];
	if (!value) throw new Error(`--color-${name} not found in tokens.css`);
	return value;
};
const portrait = await readFile("src/assets/eu-dither.png", "base64");

// the lasso of src/scripts/thread.ts, in thousandths of the portrait's square
const at = (u, v) =>
	`${FIGURE.x + (u / 1000) * FIGURE.size} ${FIGURE.y + (v / 1000) * FIGURE.size}`;
const behind = `M${WIDTH + STROKE} ${at(0, 400).split(" ")[1]} C${at(1120, 350)} ${at(930, 590)} ${at(600, 610)} C${at(350, 626)} ${at(100, 650)} ${at(112, 775)}`;
const across = `M${at(112, 775)} C${at(124, 895)} ${at(400, 905)} ${at(610, 850)} C${at(750, 813)} ${at(880, 752)} ${at(985, 772)} C${at(1100, 794)} ${at(1170, 880)} ${at(1190, 1060)}`;

const svg = (path) =>
	`<svg viewBox="0 0 ${WIDTH} ${HEIGHT}"><path d="${path}" fill="none" stroke="${token("ink")}" stroke-width="${STROKE}"/></svg>`;

const html = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@500&family=JetBrains+Mono:wght@500&display=block">
<style>
	* { margin: 0; }
	body { position: relative; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; background: ${token("field")}; color: ${token("field-ink")}; }
	body > * { position: absolute; }
	body > svg { inset: 0; width: 100%; height: 100%; }
	h1 { left: 50px; top: 14px; font: 500 219px/0.92 "Schibsted Grotesk"; letter-spacing: -0.055em; white-space: nowrap; }
	img { left: ${FIGURE.x}px; top: ${FIGURE.y}px; width: ${FIGURE.size}px; image-rendering: pixelated; }
	.sign { left: 60px; bottom: 52px; display: flex; align-items: center; gap: 16px; font: 500 32px/1 "JetBrains Mono"; letter-spacing: -0.02em; }
	.sign svg { height: 50px; }
</style>
<h1>João Nobre</h1>
${svg(behind)}
<img src="data:image/png;base64,${portrait}">
${svg(across)}
<div class="sign">
	<svg viewBox="12 2 42 60" fill="none"><g stroke="currentColor" stroke-width="6"><path d="M32 5V59"/><path d="M32 8H41C55 8 55 25 32 32C9 39 9 56 23 56H32"/></g><circle cx="32" cy="32" r="3.4" fill="${token("ink")}"/></svg>
	<span>gepetojj.com</span>
</div>`;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({
	viewport: { width: WIDTH, height: HEIGHT },
});
await page.setContent(html, { waitUntil: "load" });
const loaded = await page.evaluate(async () => {
	await document.fonts.ready;
	return [...document.fonts].filter((f) => f.status === "loaded").length;
});
if (loaded < 2) throw new Error("fonts did not load; check the network");

await sharp(await page.screenshot())
	.png({ compressionLevel: 9 })
	.toFile(OUT);
console.log(`wrote ${OUT}`);
// closing system Chrome can hang; the process owns it, so leaving ends it
process.exit(0);
