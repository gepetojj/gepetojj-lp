import assert from "node:assert/strict";
import { test } from "node:test";

import sharp from "sharp";

import { renderOg } from "./og.ts";

test("the share image is 1200 by 630, with any title", async () => {
	for (const title of ["Oi", `"A" & <B> ${"ção ".repeat(20)}`]) {
		const { format, width, height } = await sharp(
			await renderOg(title),
		).metadata();
		assert.deepEqual([format, width, height], ["png", 1200, 630]);
	}
});

test("the title keeps its margins and the signature shows", async () => {
	const image = await renderOg(
		"Uma história comprida ".repeat(5).slice(0, 90),
	);
	const inkIn = async (
		left: number,
		top: number,
		width: number,
		height: number,
	) => {
		// stats() reads the whole input, so the crop has to be a file of its own
		const crop = await sharp(image)
			.extract({ left, top, width, height })
			.toBuffer();
		const { channels } = await sharp(crop).stats();
		return channels[0].min < 100;
	};
	assert.equal(await inkIn(1150, 0, 50, 630), false, "right margin");
	assert.equal(await inkIn(0, 590, 1200, 40), false, "bottom margin");
	assert.equal(await inkIn(60, 510, 60, 70), true, "mark");
	assert.equal(await inkIn(130, 510, 300, 70), true, "name");
});
