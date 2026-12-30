import assert from "node:assert/strict";
import { test } from "node:test";

import { isLive } from "./live.ts";

test("only an explicit draft: false is live", () => {
	assert.ok(isLive("---\ndraft: false\n---\n"));
	assert.ok(isLive("---\ndraft: false # ok do João\n---\n"));
	assert.ok(isLive("---\r\ndraft: False\r\n---\r\n"));
	assert.ok(!isLive("---\ndraft: true\n---\n\ndraft: false\n"));
	assert.ok(!isLive("---\ntitle: x\n---\n"));
});
