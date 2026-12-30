import { globSync, readFileSync } from "node:fs";

export interface PostFile {
	key: string;
	locale: string;
	slug: string;
	live: boolean;
}

/** The posts as files, for what runs outside Astro: its config and the tests. */
export function postFiles(): PostFile[] {
	return globSync("src/content/blog/*/*.mdx").map((file) => {
		const [locale, key] = file
			.replace(/\.mdx$/, "")
			.split(/[\\/]/)
			.reverse();
		const source = readFileSync(file, "utf8");
		return {
			key,
			locale,
			slug: source.match(/^slug:\s*["']?([\w-]+)/m)?.[1] ?? "",
			live: isLive(source),
		};
	});
}

export function isLive(source: string): boolean {
	const [, head = ""] = source.match(/^---\r?\n([\s\S]*?)\r?\n---/) ?? [];
	return /^draft:\s*false\s*(#.*)?$/im.test(head);
}
