import type { APIRoute } from "astro";

import { type Locale, useTranslations } from "../../../i18n";
import { blogRss } from "../../../lib/blog/feeds";
import { localePaths } from "../../../lib/blog/paths";
import { getPosts } from "../../../lib/blog/posts";
import { publishedIn } from "../../../lib/blog/select";

export async function getStaticPaths() {
	const posts = await getPosts();
	return localePaths(posts).filter(
		({ props }) => publishedIn(posts, props.locale).length > 0,
	);
}

export const GET: APIRoute<{ locale: Locale }> = async ({ props }) =>
	new Response(
		await blogRss(
			await getPosts(),
			props.locale,
			useTranslations(props.locale),
		),
		{ headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
	);
