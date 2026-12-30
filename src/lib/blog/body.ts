const FENCE =
	/^[ \t]*(`{3,}|~{3,})[^\n]*\n(?:[\s\S]*?^[ \t]*\1[`~]*[ \t]*$|[\s\S]*)/gm;
const INLINE = /(?<!`)(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g;

/** Runs `edit` on everything outside code, and leaves the code as it is. */
export function editOutsideCode(
	body: string,
	edit: (text: string) => string,
): string {
	const kept: string[] = [];
	const keep = (code: string) => `\uE000${kept.push(code) - 1}\uE000`;
	const masked = body.replace(FENCE, keep).replace(INLINE, keep);
	const restore = (text: string): string =>
		text.replace(/\uE000(\d+)\uE000/g, (_, i) => restore(kept[Number(i)]));
	return restore(edit(masked));
}

/** The body as read: no code, no module lines. */
export function proseOf(body: string): string {
	return body
		.replace(FENCE, "")
		.replace(INLINE, "")
		.replace(/^(?:import|export)\s.*$/gm, "");
}
