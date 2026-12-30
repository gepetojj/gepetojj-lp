import assert from "node:assert/strict";
import { test } from "node:test";

import ptBr from "../../i18n/locales/pt-br.ts";
import { PERSON_ID } from "../seo.ts";
import { post } from "./fixtures.ts";
import { postGraph } from "./schema.ts";

const article = (over = {}) => {
	const graph = postGraph(post({ data: over }), ptBr) as {
		"@graph": Record<string, unknown>[];
	};
	return graph["@graph"].find((node) => node["@type"] === "BlogPosting");
};

test("the article belongs to the one João Nobre", () => {
	assert.deepEqual(article()?.author, { "@id": PERSON_ID });
	assert.equal(article()?.inLanguage, "pt-BR");
	assert.equal(article()?.image, "https://gepetojj.com/blog/og/x-pt-br.png");
});

test("dateModified only when it was updated", () => {
	assert.ok(!("dateModified" in (article() ?? {})));
	assert.match(
		String(article({ updatedAt: new Date("2027-01-02") })?.dateModified),
		/^2027-01-02/,
	);
});
