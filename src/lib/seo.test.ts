import assert from "node:assert/strict";
import { test } from "node:test";

import en from "../i18n/locales/en.ts";
import es from "../i18n/locales/es.ts";
import ptBr from "../i18n/locales/pt-br.ts";
import { PERSON_ID, personNode, toJsonLd, websiteNode } from "./seo.ts";

test("JSON-LD cannot close its own script tag", () => {
	const graph = { headline: '</script><b> & "aspas"' };
	const text = toJsonLd(graph);
	assert.ok(!text.includes("<"));
	assert.deepEqual(JSON.parse(text), graph);
});

test("one person and one site, whatever the language", () => {
	for (const t of [ptBr, en, es]) {
		assert.equal(personNode(t)["@id"], PERSON_ID);
	}
	assert.deepEqual(websiteNode().inLanguage, ["pt-BR", "en", "es"]);
});
