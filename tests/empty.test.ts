// Runs over a production build while nothing is published: pnpm test:empty
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const live = globSync("src/content/blog/*/*.mdx").some((file) =>
	/^draft:\s*false\s*$/m.test(readFileSync(file, "utf8")),
);

test("without published posts there is no trace of the blog", {
	skip: live,
}, async () => {
	for (const file of ["index.html", "en/index.html", "es/index.html"]) {
		assert.doesNotMatch(
			await readFile(`dist/${file}`, "utf8"),
			/blog\//,
			file,
		);
	}
	await assert.rejects(readFile("dist/blog/index.html"));
	await assert.rejects(readFile("dist/blog/modelo/index.html"));
	await assert.rejects(readFile("dist/blog/modelo.md"));
	assert.doesNotMatch(
		await readFile("dist/sitemap-index.xml", "utf8"),
		/blog/,
	);
});
