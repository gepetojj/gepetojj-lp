import { proseOf } from "./body.ts";
import type { Post } from "./types.ts";

const PENDING = /\[confirmar:[^\]]*\]?/i;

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
		const prose = proseOf(post.body);

		for (const [, alt, src] of prose.matchAll(
			/!\[([^\]]*)\]\(([^)\s]*)[^)]*\)/g,
		)) {
			if (!alt.trim()) {
				problems.push(`${name}: imagem sem texto alternativo (${src})`);
			}
		}

		if (post.data.draft) continue;

		const pending = [post.data.title, post.data.description, post.body]
			.join("\n")
			.match(PENDING);
		if (pending) problems.push(`${name}: falta confirmar: ${pending[0]}`);
		if (!/<Piece\b/.test(prose)) {
			problems.push(
				`${name}: post publicado sem peça interativa (<Piece>)`,
			);
		}
	}

	return problems;
}
