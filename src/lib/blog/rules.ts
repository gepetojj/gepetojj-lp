import type { Root } from "mdast";

import { isLocale } from "../../i18n/config.ts";
import { attributeOf, isComponent, parseBody, walk } from "./body.ts";
import type { Post } from "./types.ts";

// "[confirmar: x]" and its near misses, but not a link called "[confirm](...)"
const PENDING = /\[\s*confirm(?:ar)?\b[^\]]{0,80}(?!\]\()/i;
const KEY = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// what the font of the share image has: src/lib/blog/og.ts
const UNDRAWABLE =
	/[^\u0020-\u007e\u00a0-\u00ff\u0152\u0153\u2010-\u2027\u2030-\u203a\u20ac\u2122\u2212]/u;

function groupBy(posts: Post[], keyOf: (post: Post) => string) {
	const groups = new Map<string, Post[]>();
	for (const post of posts) {
		const key = keyOf(post);
		groups.set(key, [...(groups.get(key) ?? []), post]);
	}
	return groups;
}

/** Everything that keeps the blog from being published, one message each. */
export function validatePosts(posts: Post[]): string[] {
	const problems: string[] = [];

	for (const [key, versions] of groupBy(posts, (post) => post.key)) {
		const originals = versions.filter((post) => post.data.original);
		if (originals.length !== 1) {
			problems.push(
				`${key}: precisa de exatamente uma versão com "original: true", tem ${originals.length}`,
			);
			continue;
		}
		const [original] = originals;
		if (original.locale === "es") {
			problems.push(`${key}/es: o original é em pt-br ou en`);
		}
		for (const post of versions) {
			if (original.data.draft && !post.data.draft) {
				problems.push(
					`${key}/${post.locale}: tradução publicada com o original em rascunho`,
				);
			}
		}
	}

	for (const group of groupBy(
		posts,
		(post) => `${post.locale}/${post.data.slug}`,
	).values()) {
		if (group.length > 1) {
			const names = group.map((post) => `${post.key}/${post.locale}`);
			problems.push(
				`${names.join(" e ")}: mesmo slug "${group[0].data.slug}"`,
			);
		}
	}

	for (const post of posts) {
		const name = `${post.key}/${post.locale}`;
		if (!isLocale(post.locale)) {
			problems.push(
				`${name}.mdx: o arquivo se chama pt-br.mdx, en.mdx ou es.mdx`,
			);
		}
		if (!KEY.test(post.key)) {
			problems.push(
				`${post.key}: a pasta usa só minúsculas, números e hífens`,
			);
		}

		const glyph = post.data.title.match(UNDRAWABLE);
		if (glyph) {
			problems.push(
				`${name}: "${glyph[0]}" no título não sai na imagem de compartilhamento`,
			);
		}

		if (!post.data.draft) {
			const pending = [post.data.title, post.data.description, post.body]
				.join("\n\n")
				.match(PENDING);
			if (pending) {
				problems.push(`${name}: falta confirmar: ${pending[0]}`);
			}
		}

		let body: Root;
		try {
			body = parseBody(post.body);
		} catch (error) {
			problems.push(`${name}: MDX inválido: ${error}`);
			continue;
		}
		problems.push(
			...bodyProblems(body, post.data.draft).map(
				(problem) => `${name}: ${problem}`,
			),
		);
	}

	return problems;
}

function bodyProblems(body: Root, draft: boolean): string[] {
	const problems: string[] = [];
	let pieces = 0;
	for (const node of walk(body)) {
		if (
			(node.type === "image" || node.type === "imageReference") &&
			!node.alt?.trim()
		) {
			const source = node.type === "image" ? node.url : node.identifier;
			problems.push(`imagem sem texto alternativo (${source})`);
		}
		if (
			isComponent(node, "img") &&
			attributeOf(node, "alt") === undefined
		) {
			problems.push("imagem <img> sem alt");
		}
		if (isComponent(node, "Piece")) {
			pieces++;
			for (const attribute of ["alt", "caption"]) {
				if (!attributeOf(node, attribute)?.trim()) {
					problems.push(
						`<Piece> precisa de ${attribute} em texto entre aspas`,
					);
				}
			}
		}
	}
	if (!draft && pieces === 0) {
		problems.push("post publicado sem peça interativa (<Piece>)");
	}
	return problems;
}
