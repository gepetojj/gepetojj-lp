import assert from "node:assert/strict";
import { test } from "node:test";

import { post } from "./fixtures.ts";
import { toMarkdown } from "./markdown.ts";

test("starts with title, author, date and address", () => {
	const text = toMarkdown(post());
	assert.match(text, /^# Título\n/);
	assert.match(text, /João Nobre/);
	assert.match(text, /30 de dezembro de 2026/);
	assert.match(text, /https:\/\/gepetojj\.com\/blog\/x\//);
});

test("components become text", () => {
	const text = toMarkdown(
		post({
			body: `import Demo from "./Demo.astro";

Antes.

<Piece
	wide
	alt="A > B"
	caption='Diz "oi".'
>
	<Demo label="x" />
</Piece>

<Note label="Um desvio">
	Fica.
</Note>

Depois.`,
		}),
	);
	assert.match(text, /\[Peça interativa: A > B\. Diz "oi"\.\]/);
	assert.match(text, /\*\*Um desvio\*\*\n\nFica\./);
	assert.doesNotMatch(text, /import|<Demo|<Piece|<\/?Note/);
	assert.match(text, /Antes\.[\s\S]*Depois\./);
});

test("code stays as written", () => {
	const code = '```mdx\nimport A from "a";\n<Piece alt="z">\n</Piece>\n```';
	assert.ok(
		toMarkdown(post({ body: `${code}\n\nUse \`<Note>\`.` })).includes(code),
	);
});
