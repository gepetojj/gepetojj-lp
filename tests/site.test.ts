// Runs over a build with drafts: pnpm test:site
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

import sharp from "sharp";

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

test("the post has its own share image, article data and Markdown", async () => {
	const html = await page("/blog/modelo/index.html");
	assert.match(html, /og:type" content="article"/);
	assert.match(
		html,
		/og:image" content="https:\/\/gepetojj.com\/blog\/og\/modelo-pt-br.png"/,
	);
	const { width, height } = await sharp(
		"dist/blog/og/modelo-pt-br.png",
	).metadata();
	assert.deepEqual([width, height], [1200, 630]);
	const [, data] = html.match(/ld\+json">([^<]+)</) ?? [];
	const types = JSON.parse(data)["@graph"].map(
		(node: { "@type": string }) => node["@type"],
	);
	assert.deepEqual(types, [
		"WebSite",
		"BlogPosting",
		"BreadcrumbList",
		"Person",
	]);
	assert.match(await page("/blog/modelo.md"), /\[Peça interativa: O laço/);
});

test("drafts stay out of what search engines and AI readers follow", async () => {
	for (const file of ["/sitemap-blog.xml", "/sitemap-0.xml", "/llms.txt"]) {
		assert.doesNotMatch(await page(file), /modelo/, file);
	}
	// the feed only exists once something is published in that language
	assert.doesNotMatch(await page("/blog/rss.xml").catch(() => ""), /modelo/);
});

test("the portfolio leads to the blog", async () => {
	const html = await page("/index.html");
	assert.match(html, /id="blog"/);
	assert.match(html, /href="\/blog\/"/);
	assert.match(html, /class="post-row"/);
});
