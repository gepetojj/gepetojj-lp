import assert from "node:assert/strict";
import { test } from "node:test";

import { post } from "./fixtures.ts";
import {
	formatDate,
	listFor,
	postPath,
	readingMinutes,
	relatedTo,
	versionsOf,
} from "./select.ts";

const translation = { original: false };

test("an empty blog lists nothing", () => {
	assert.deepEqual(listFor([], "en"), []);
});

test("the list prefers the reader's language and falls back to the original", () => {
	const pt = post({ locale: "pt-br" });
	const en = post({ locale: "en", data: translation });
	assert.deepEqual(listFor([pt, en], "en"), [{ post: en, foreign: false }]);

	const enOriginal = post({ locale: "en" });
	const es = post({ locale: "es", data: translation });
	assert.deepEqual(listFor([es, enOriginal], "pt-br"), [
		{ post: enOriginal, foreign: true },
	]);
});

test("newest first, ties by key", () => {
	const old = post({
		key: "z",
		data: { publishedAt: new Date("2025-01-01") },
	});
	const keys = listFor(
		[old, post({ key: "b" }), post({ key: "a" })],
		"pt-br",
	).map((item) => item.post.key);
	assert.deepEqual(keys, ["a", "b", "z"]);
});

test("versions start with the original", () => {
	const pt = post({ data: translation });
	const en = post({ locale: "en" });
	assert.deepEqual(versionsOf([pt, en, post({ key: "y" })], "x"), [en, pt]);
});

test("related posts leave out the post itself", () => {
	const posts = ["a", "b", "c", "d"].map((key) => post({ key }));
	assert.deepEqual(
		relatedTo(posts, posts[0]).map((item) => item.post.key),
		["b", "c"],
	);
});

test("paths carry the language, except Portuguese", () => {
	assert.equal(postPath(post()), "/blog/x/");
	assert.equal(postPath(post({ locale: "en" })), "/en/blog/x/");
});

test("dates do not shift with the time zone", () => {
	process.env.TZ = "America/Maceio";
	const day = new Date("2026-12-30");
	assert.equal(day.getDate(), 29, "the zone is applied");
	assert.equal(formatDate(day, "pt-br"), "30 de dezembro de 2026");
});

test("reading time ignores imports and code", () => {
	assert.equal(readingMinutes("oi"), 1);
	const words = "palavra ".repeat(440);
	assert.equal(readingMinutes(words), 2);
	assert.equal(
		readingMinutes(
			`import A from "./A.astro";\n\n${words}\n\`\`\`js\n${words}\n\`\`\``,
		),
		2,
	);
});

test("reading time ignores inline data", () => {
	const rows = "\t{ tempo: 1, valor: 2 },\n".repeat(400);
	assert.equal(readingMinutes(`export const data = [\n${rows}];\n\noi`), 1);
});
