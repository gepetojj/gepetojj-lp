import { getRssString } from "@astrojs/rss";

import { absoluteUrl, SITE } from "../../config/site.ts";
import {
	DEFAULT_LOCALE,
	LOCALE_HTML_LANG,
	LOCALES,
	type Locale,
} from "../../i18n/config.ts";
import type { Translations } from "../../i18n/types.ts";
import {
	blogPath,
	listFor,
	markdownPath,
	postPath,
	publishedIn,
	versionsOf,
} from "./select.ts";
import type { Post } from "./types.ts";

const publishedOnly = (posts: Post[]) =>
	posts.filter((post) => !post.data.draft);
const changed = (post: Post) =>
	(post.data.updatedAt ?? post.data.publishedAt).toISOString().slice(0, 10);

export function blogRss(
	posts: Post[],
	locale: Locale,
	t: Translations,
): Promise<string> {
	return getRssString({
		title: `${t.blog.title}, ${SITE.author.name}`,
		description: t.blog.description,
		site: absoluteUrl(blogPath(locale)),
		customData: `<language>${LOCALE_HTML_LANG[locale]}</language>`,
		items: publishedIn(posts, locale).map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.publishedAt,
			link: absoluteUrl(postPath(post)),
		})),
	});
}

interface Version {
	path: string;
	lang: string;
}

// slugs and languages are plain ASCII, so nothing here needs escaping
function urlEntry(
	path: string,
	versions: Version[],
	fallback: string,
	lastmod: string,
): string {
	const links = [
		...versions.map(({ path, lang }) => [lang, path]),
		["x-default", fallback],
	].map(
		([lang, path]) =>
			`<xhtml:link rel="alternate" hreflang="${lang}" href="${absoluteUrl(path)}"/>`,
	);
	return `<url><loc>${absoluteUrl(path)}</loc><lastmod>${lastmod}</lastmod>${links.join("")}</url>`;
}

export function blogSitemap(all: Post[]): string {
	const posts = publishedOnly(all);
	const newest = posts.map(changed).sort().at(-1);
	const lists: Version[] = LOCALES.map((locale) => ({
		path: blogPath(locale),
		lang: LOCALE_HTML_LANG[locale],
	}));

	const entries = newest
		? lists.map(({ path }) =>
				urlEntry(path, lists, blogPath(DEFAULT_LOCALE), newest),
			)
		: [];
	for (const post of posts) {
		const versions = versionsOf(posts, post.key);
		entries.push(
			urlEntry(
				postPath(post),
				versions.map((version) => ({
					path: postPath(version),
					lang: LOCALE_HTML_LANG[version.locale],
				})),
				postPath(versions[0]),
				changed(post),
			),
		);
	}
	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
}

/** https://llmstxt.org */
export function llmsText(all: Post[], about = ""): string {
	const posts = publishedOnly(all);
	const lines = listFor(posts, DEFAULT_LOCALE)
		.flatMap(({ post }) => versionsOf(posts, post.key))
		.map(
			(post) =>
				`- [${post.data.title}](${absoluteUrl(markdownPath(post))}): ${post.data.description} (${LOCALE_HTML_LANG[post.locale]})`,
		);
	const sections = [
		`# ${SITE.author.name} (${SITE.author.alternateName})`,
		about && `> ${about}`,
		`## Portfolio\n\n${LOCALES.map((locale) => {
			const path = blogPath(locale).replace(/blog\/$/, "");
			return `- [${LOCALE_HTML_LANG[locale]}](${absoluteUrl(path)})`;
		}).join("\n")}`,
		lines.length > 0 && `## Blog\n\n${lines.join("\n")}`,
	];
	return `${sections.filter(Boolean).join("\n\n")}\n`;
}
