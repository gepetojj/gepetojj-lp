import type { APIRoute } from "astro";

import { blogSitemap } from "../lib/blog/feeds";
import { getPosts } from "../lib/blog/posts";

export const GET: APIRoute = async () =>
	new Response(blogSitemap(await getPosts()), {
		headers: { "Content-Type": "application/xml; charset=utf-8" },
	});
