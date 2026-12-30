import type { APIRoute } from "astro";

import { renderOg } from "../../../lib/blog/og";
import { getPosts, type PostEntry } from "../../../lib/blog/posts";
import { versionId } from "../../../lib/blog/select";

export async function getStaticPaths() {
	return (await getPosts()).map((post) => ({
		params: { id: versionId(post) },
		props: { post },
	}));
}

export const GET: APIRoute<{ post: PostEntry }> = async ({ props }) =>
	new Response(new Uint8Array(await renderOg(props.post.data.title)), {
		headers: { "Content-Type": "image/png" },
	});
