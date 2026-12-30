import { type CollectionEntry, getCollection } from "astro:content";

import type { Locale } from "../../i18n/config.ts";
import { validatePosts } from "./rules.ts";
import type { Post } from "./types.ts";

/** Drafts show while developing and in deploy previews, never in production. */
export const showDrafts: boolean =
	import.meta.env.DEV ||
	process.env.VERCEL_ENV === "preview" ||
	process.env.BLOG_DRAFTS === "1";

export type PostEntry = Post & { entry: CollectionEntry<"blog"> };

/** Every visible post. Throws, and so fails the build, when one breaks a rule. */
export async function getPosts(): Promise<PostEntry[]> {
	const posts = (await getCollection("blog")).map((entry) => {
		const [key, locale] = entry.id.split("/");
		return {
			key,
			locale: locale as Locale,
			data: entry.data,
			body: entry.body ?? "",
			entry,
		};
	});
	const problems = validatePosts(posts);
	if (problems.length) {
		throw new Error(`Blog:\n- ${problems.join("\n- ")}`);
	}
	return posts.filter((post) => showDrafts || !post.data.draft);
}
