import type { APIRoute } from "astro";

import { toMarkdown } from "../../../lib/blog/markdown";
import { localeParam } from "../../../lib/blog/paths";
import { getPosts, type PostEntry } from "../../../lib/blog/posts";

export async function getStaticPaths() {
	return (await getPosts()).map((post) => ({
		params: { locale: localeParam(post.locale), slug: post.data.slug },
		props: { post },
	}));
}

export const GET: APIRoute<{ post: PostEntry }> = ({ props }) =>
	new Response(toMarkdown(props.post), {
		headers: { "Content-Type": "text/markdown; charset=utf-8" },
	});
