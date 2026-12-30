import assert from "node:assert/strict";
import { test } from "node:test";

import { frontmatter } from "./frontmatter.ts";

const valid = {
	title: "Título",
	description: "Uma frase que descreve o post com o tamanho mínimo.",
	slug: "x",
	publishedAt: new Date("2026-12-30"),
};
const ok = (over: object) =>
	frontmatter.safeParse({ ...valid, ...over }).success;

test("dates come from YAML or as AAAA-MM-DD", () => {
	assert.ok(ok({}));
	assert.ok(ok({ publishedAt: "2026-12-30" }));
	assert.equal(frontmatter.parse(valid).draft, true);
});

test("a blank date is an error, never 1970", () => {
	assert.ok(!ok({ updatedAt: null }));
	assert.ok(!ok({ publishedAt: null }));
	assert.ok(!ok({ publishedAt: "" }));
});

test("an update does not come before the publication", () => {
	assert.ok(!ok({ updatedAt: new Date("2026-12-29") }));
	assert.ok(ok({ updatedAt: new Date("2026-12-31") }));
});
