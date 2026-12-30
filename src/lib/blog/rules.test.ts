import assert from "node:assert/strict";
import { test } from "node:test";

import { post } from "./fixtures.ts";
import { validatePosts } from "./rules.ts";

const one = (
	posts: Parameters<typeof validatePosts>[0],
	...parts: string[]
) => {
	const found = validatePosts(posts);
	assert.equal(found.length, 1, found.join("\n") || "no message");
	for (const part of parts) assert.ok(found[0].includes(part), found[0]);
};
const piece = '\n<Piece alt="A" caption="C"><Demo /></Piece>\n';

test("a valid post has no problems", () => {
	assert.deepEqual(validatePosts([post()]), []);
});

test("each post has exactly one original", () => {
	one([post({ data: { original: false } })], "x");
	one([post(), post({ locale: "en" })], "x");
});

test("a slug is unique inside a language", () => {
	one([post({ key: "a" }), post({ key: "b" })], "a", "b");
	assert.deepEqual(
		validatePosts([
			post(),
			post({ locale: "en", data: { original: false } }),
		]),
		[],
	);
});

test("[confirmar: blocks publishing, wherever it is", () => {
	one(
		[post({ body: `Foram [confirmar: quantos?] dias.${piece}` })],
		"quantos?",
	);
	one([post({ data: { title: "Em [confirmar: ano]" } })], "ano");
	one(
		[post({ data: { description: "[Confirmar: resumo] do post" } })],
		"resumo",
	);
	assert.deepEqual(
		validatePosts([
			post({ body: "[confirmar: tudo]", data: { draft: true } }),
		]),
		[],
	);
});

test("a published post needs an interactive piece", () => {
	one([post({ body: "Só texto." })], "Piece");
	one([post({ body: "```mdx\n<Piece alt>\n```" })], "Piece");
	one([post({ body: "Use `<Piece>`." })], "Piece");
});

test("images need alternative text, drafts included", () => {
	one([post({ body: `![](./a.png)${piece}` })], "./a.png");
	one([post({ body: "![ ](./a.png)", data: { draft: true } })], "./a.png");
	assert.deepEqual(
		validatePosts([
			post({
				body: `![Tela](./a.png)\n\n~~~md\n![](x.png)\n~~~${piece}`,
			}),
		]),
		[],
	);
});

test("a translation is not published before its original", () => {
	one(
		[
			post({ data: { draft: true } }),
			post({ locale: "en", data: { original: false } }),
		],
		"x/en",
	);
});

test("the original is in Portuguese or English", () => {
	one([post({ locale: "es" })], "x/es");
});
