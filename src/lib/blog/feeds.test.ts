import assert from "node:assert/strict";
import { test } from "node:test";

import ptBr from "../../i18n/locales/pt-br.ts";
import { blogRss, blogSitemap, llmsText } from "./feeds.ts";
import { post } from "./fixtures.ts";

const pt = post({ data: { slug: "laco", title: "A & <B>" } });
const en = post({
	locale: "en",
	data: { slug: "knot", original: false, updatedAt: new Date("2027-01-02") },
});

test("the sitemap links each version to the translated address of the others", () => {
	const xml = blogSitemap([pt, en]);
	const entry = xml
		.split("<url>")
		.find((part) =>
			part.includes("<loc>https://gepetojj.com/blog/laco/</loc>"),
		);
	assert.ok(entry);
	assert.match(
		entry,
		/hreflang="pt-BR" href="https:\/\/gepetojj\.com\/blog\/laco\/"/,
	);
	assert.match(
		entry,
		/hreflang="en" href="https:\/\/gepetojj\.com\/en\/blog\/knot\/"/,
	);
	assert.match(
		entry,
		/hreflang="x-default" href="https:\/\/gepetojj\.com\/blog\/laco\/"/,
	);
	assert.match(xml, /<lastmod>2027-01-02<\/lastmod>/);
	assert.match(xml, /<loc>https:\/\/gepetojj\.com\/es\/blog\/<\/loc>/);
});

test("drafts are never announced, not even where they show", () => {
	const draft = post({ key: "d", data: { slug: "segredo", draft: true } });
	assert.doesNotMatch(blogSitemap([pt, draft]), /segredo/);
	assert.doesNotMatch(llmsText([pt, draft]), /segredo/);
	assert.doesNotMatch(blogSitemap([draft]), /<url>/);
});

test("llms.txt introduces João and links the Markdown of each post", () => {
	const text = llmsText([pt, en]);
	assert.match(text, /^# João Nobre/);
	assert.match(
		text,
		/\[A & <B>\]\(https:\/\/gepetojj\.com\/blog\/laco\.md\)/,
	);
	assert.match(text, /https:\/\/gepetojj\.com\/en\/blog\/knot\.md/);
});

test("the feed escapes titles and carries only its language", async () => {
	const xml = await blogRss([pt, en], "pt-br", ptBr);
	assert.match(xml, /<title>A &amp; &lt;B&gt;<\/title>/);
	assert.match(xml, /<link>https:\/\/gepetojj\.com\/blog\/laco\/<\/link>/);
	assert.doesNotMatch(xml, /knot/);
});
