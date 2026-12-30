// Runs over a build with drafts: pnpm test:site
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const page = (path: string) => readFile(`dist${path}`, "utf8");
const count = (html: string, pattern: RegExp) =>
	[...html.matchAll(pattern)].length;

test("the post has its title, language, draft guard and piece", async () => {
	const html = await page("/blog/modelo/index.html");
	assert.match(html, /<html lang="pt-BR"/);
	assert.equal(count(html, /<h1[\s>]/g), 1);
	assert.match(html, /name="robots" content="noindex/);
	assert.match(html, /<figure[^>]*class="[^"]*piece/);
	assert.match(html, /30 de dezembro de 2026/);
	assert.match(
		html,
		/rel="canonical" href="https:\/\/gepetojj.com\/blog\/modelo\/"/,
	);
});

test("the language switcher only offers versions that exist", async () => {
	const html = await page("/blog/modelo/index.html");
	const nav = html.slice(html.indexOf("<nav"), html.indexOf("</nav>"));
	assert.deepEqual(
		[...nav.matchAll(/hreflang="([^"]+)"/g)].map((m) => m[1]),
		["pt-br"],
	);
	assert.doesNotMatch(html, /rel="alternate" hreflang="es"/);
});

test("the English list shows the Portuguese post and says so", async () => {
	const html = await page("/en/blog/index.html");
	assert.match(html, /<html lang="en"/);
	assert.match(html, /<a[^>]*href="\/blog\/modelo\/"[^>]*lang="pt-BR"/);
	assert.match(html, /in Portuguese/);
});

test("from a post, the menu goes back to the portfolio", async () => {
	const html = await page("/blog/modelo/index.html");
	assert.match(html, /href="\/#trabalho"/);
	assert.doesNotMatch(html, /href="#trabalho"/);
});
