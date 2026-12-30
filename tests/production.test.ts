// Runs over a production build: pnpm test:prod
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { postFiles } from "../src/lib/blog/live.ts";

const posts = postFiles();
const built = globSync("dist/**/*.{html,xml,md,txt,png}");

test("no draft reaches production, not even its address", () => {
	assert.ok(built.length > 0, "run astro build first");
	for (const { key, locale, slug } of posts.filter((post) => !post.live)) {
		const prefix = locale === "pt-br" ? "" : `/${locale}`;
		const traces = [
			`${prefix}/blog/${slug}/`,
			`${prefix}/blog/${slug}.md`,
			`/blog/og/${key}-${locale}.png`,
		];
		for (const file of built) {
			const path = `${file.slice("dist".length)}`;
			const text = file.endsWith(".png")
				? ""
				: readFileSync(file, "utf8");
			for (const trace of traces) {
				assert.ok(!path.startsWith(trace), `${file} is a draft`);
				assert.ok(
					!text.includes(`"${trace}`) &&
						!text.includes(`.com${trace}`),
					`${file} mentions the draft ${trace}`,
				);
			}
		}
	}
});

test("the blog only shows once something is published", () => {
	const live = posts.some((post) => post.live);
	const has = (file: string) => built.includes(file);
	const read = (file: string) => readFileSync(file, "utf8");
	assert.equal(has("dist/blog/index.html"), live);
	assert.equal(read("dist/sitemap-index.xml").includes("sitemap-blog"), live);
	for (const locale of ["", "en/", "es/"]) {
		const home = read(`dist/${locale}index.html`);
		assert.equal(home.includes(`href="/${locale}blog/"`), live, locale);
	}
});
