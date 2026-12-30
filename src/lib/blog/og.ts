import { readFile } from "node:fs/promises";
import { join } from "node:path";

import satori from "satori";
import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;
// --color-field, --color-field-ink and --color-ink: satori does not read oklch
const FIELD = "#fb6c2b";
const FIELD_INK = "#120d0b";
const INK = "#f0ece7";

const font = (family: string, file: string) =>
	readFile(
		join(process.cwd(), "node_modules/@fontsource", family, "files", file),
	);

const el = (
	type: string,
	style: object | undefined,
	children?: unknown,
	props: object = {},
) => ({ type, props: { ...props, style, children } });

/** The share image of a post: its title on the ember field, signed. */
export async function renderOg(title: string): Promise<Buffer> {
	const size = title.length > 60 ? 76 : title.length > 30 ? 92 : 116;
	const mark = el(
		"svg",
		undefined,
		[
			el("path", undefined, undefined, {
				d: "M32 5V59M32 8H41C55 8 55 25 32 32C9 39 9 56 23 56H32",
				stroke: FIELD_INK,
				"stroke-width": 6,
			}),
			el("circle", undefined, undefined, {
				cx: 32,
				cy: 32,
				r: 3.4,
				fill: INK,
			}),
		],
		{ viewBox: "12 2 42 60", width: 39, height: 56, fill: "none" },
	);
	const svg = await satori(
		el(
			"div",
			{
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				boxSizing: "border-box",
				width: "100%",
				height: "100%",
				padding: "56px 64px",
				background: FIELD,
				color: FIELD_INK,
				fontFamily: "Schibsted Grotesk",
			},
			[
				el(
					"div",
					{
						fontSize: size,
						lineHeight: 1.04,
						letterSpacing: "-0.04em",
						lineClamp: 5,
						display: "block",
					},
					title,
				),
				el(
					"div",
					{
						display: "flex",
						alignItems: "center",
						gap: 20,
						fontSize: 32,
					},
					[mark, el("span", undefined, "João Nobre, gepetojj.com")],
				),
			],
		),
		{
			width: WIDTH,
			height: HEIGHT,
			fonts: [
				{
					name: "Schibsted Grotesk",
					data: await font(
						"schibsted-grotesk",
						"schibsted-grotesk-latin-500-normal.woff",
					),
					weight: 500,
					style: "normal",
				},
			],
		},
	);
	return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
