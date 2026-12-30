import {
	DEFAULT_LOCALE,
	LOCALE_HTML_LANG,
	type Locale,
} from "../../i18n/config.ts";
import { parseBody, walk } from "./body.ts";
import type { Post } from "./types.ts";

const WORDS_PER_MINUTE = 220;

export interface ListedPost {
	post: Post;
	/** Not written in the language of the list. */
	foreign: boolean;
}

/** Every version of a post, the original first. */
export function versionsOf(posts: Post[], key: string): Post[] {
	return posts
		.filter((post) => post.key === key)
		.sort((a, b) => Number(b.data.original) - Number(a.data.original));
}

/** Each post once, in `locale` when it exists there, newest first. */
export function listFor(posts: Post[], locale: Locale): ListedPost[] {
	return [...new Set(posts.map((post) => post.key))]
		.map((key) => {
			const versions = versionsOf(posts, key);
			const own = versions.find((post) => post.locale === locale);
			return { post: own ?? versions[0], foreign: !own };
		})
		.sort(
			(a, b) =>
				b.post.data.publishedAt.getTime() -
					a.post.data.publishedAt.getTime() ||
				(a.post.key < b.post.key ? -1 : 1),
		);
}

export function relatedTo(posts: Post[], post: Post, max = 2): ListedPost[] {
	return listFor(posts, post.locale)
		.filter((item) => item.post.key !== post.key)
		.slice(0, max);
}

export function blogPath(locale: Locale): string {
	return locale === DEFAULT_LOCALE ? "/blog/" : `/${locale}/blog/`;
}

export function postPath(post: Post): string {
	return `${blogPath(post.locale)}${post.data.slug}/`;
}

/** The name of a version in file addresses: "x-pt-br". */
export function versionId(post: Post): string {
	return `${post.key}-${post.locale}`;
}

export function ogPath(post: Post): string {
	return `/blog/og/${versionId(post)}.png`;
}

export function markdownPath(post: Post): string {
	return `${postPath(post).slice(0, -1)}.md`;
}

export function feedPath(locale: Locale): string {
	return `${blogPath(locale)}rss.xml`;
}

/** Published in this very language: what a feed carries. */
export function publishedIn(posts: Post[], locale: Locale): Post[] {
	return listFor(
		posts.filter((post) => post.locale === locale && !post.data.draft),
		locale,
	).map((item) => item.post);
}

export function readingMinutes(body: string): number {
	let words = 0;
	for (const node of walk(parseBody(body))) {
		if (node.type === "text") {
			words += node.value.split(/\s+/).filter(Boolean).length;
		}
	}
	return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function formatDate(date: Date, locale: Locale): string {
	return new Intl.DateTimeFormat(LOCALE_HTML_LANG[locale], {
		dateStyle: "long",
		timeZone: "UTC",
	}).format(date);
}
