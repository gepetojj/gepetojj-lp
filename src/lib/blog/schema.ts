import { absoluteUrl, SITE } from "../../config/site.ts";
import { LOCALE_HTML_LANG } from "../../i18n/config.ts";
import type { Translations } from "../../i18n/types.ts";
import { PERSON_ID, personNode, WEBSITE_ID, websiteNode } from "../seo.ts";
import { blogPath, ogPath, postPath } from "./select.ts";
import type { Post } from "./types.ts";

export function postGraph(post: Post, t: Translations): object {
	const { data, locale } = post;
	const url = absoluteUrl(postPath(post));
	const blog = absoluteUrl(blogPath(locale));
	const crumb = (position: number, name: string, item: string) => ({
		"@type": "ListItem",
		position,
		name,
		item,
	});

	return {
		"@context": "https://schema.org",
		"@graph": [
			websiteNode(),
			{
				"@type": "BlogPosting",
				"@id": `${url}#post`,
				url,
				mainEntityOfPage: url,
				headline: data.title,
				description: data.description,
				inLanguage: LOCALE_HTML_LANG[locale],
				datePublished: data.publishedAt.toISOString(),
				...(data.updatedAt && {
					dateModified: data.updatedAt.toISOString(),
				}),
				image: absoluteUrl(ogPath(post)),
				author: { "@id": PERSON_ID },
				publisher: { "@id": PERSON_ID },
				isPartOf: [{ "@id": WEBSITE_ID }, { "@id": `${blog}#blog` }],
			},
			{
				"@type": "BreadcrumbList",
				"@id": `${url}#breadcrumb`,
				itemListElement: [
					crumb(1, SITE.author.name, blog.replace(/blog\/$/, "")),
					crumb(2, t.blog.title, blog),
					crumb(3, data.title, url),
				],
			},
			personNode(t),
		],
	};
}
