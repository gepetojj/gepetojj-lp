import type { Locale } from "../../i18n/config.ts";

export interface PostData {
	title: string;
	/** One sentence for the list, search results and share cards. */
	description: string;
	/** Translated per language; the folder name is the stable key. */
	slug: string;
	publishedAt: Date;
	updatedAt?: Date;
	/** The version João told; the others are translations of it. */
	original: boolean;
	draft: boolean;
	/** Name in work.projects or openSource.repos. */
	project?: string;
}

export interface Post {
	key: string;
	locale: Locale;
	data: PostData;
	body: string;
}
