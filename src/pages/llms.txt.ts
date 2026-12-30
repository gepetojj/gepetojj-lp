import type { APIRoute } from "astro";

import { useTranslations } from "../i18n";
import { llmsText } from "../lib/blog/feeds";
import { getPosts } from "../lib/blog/posts";

export const GET: APIRoute = async () =>
	new Response(
		llmsText(await getPosts(), useTranslations("en").meta.description),
		{ headers: { "Content-Type": "text/plain; charset=utf-8" } },
	);
