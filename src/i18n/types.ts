import type { Locale } from "./config";

export interface WorkProject {
	/** Omitted while the product has no confirmed public link. */
	href?: string;
	tag: string;
	name: string;
	description: string;
	tags: readonly string[];
	/** Key into work-preview-images; omitted renders a text-only case. */
	domain?: string;
	accent: string;
	highlight: string;
}

export interface Figure {
	value: string;
	label: string;
}

export interface StackRow {
	area: string;
	tools: string;
}

export interface OpenSourceRepo {
	href: string;
	name: string;
	description: string;
	lang: string;
	langColor: string;
	npm?: boolean;
	/** Project page, shown next to the repository link. */
	site?: { href: string; label: string };
}

export interface Pillar {
	title: string;
	description: string;
}

export interface Translations {
	meta: {
		title: string;
		description: string;
		shortDescription: string;
		jobTitle: string;
		keywords: readonly string[];
		ogImageAlt: string;
	};
	nav: {
		about: string;
		stack: string;
		work: string;
		openSource: string;
		contact: string;
		cta: string;
		localeSwitcher: string;
	};
	hero: {
		name: string;
		alias: string;
		lead: string;
		ctaWork: string;
		portraitAlt: string;
	};
	about: {
		title: string;
		paragraphs: readonly string[];
		figures: readonly Figure[];
		nowTitle: string;
		now: string;
	};
	pillars: {
		title: string;
		subtitle: string;
		items: readonly Pillar[];
	};
	stack: {
		title: string;
		subtitle: string;
		rows: readonly StackRow[];
	};
	work: {
		title: string;
		subtitle: string;
		visitLive: string;
		projects: readonly WorkProject[];
		moreTitle: string;
		more: readonly { name: string; href: string }[];
		othersTitle: string;
		others: readonly { name: string; href: string }[];
	};
	openSource: {
		title: string;
		subtitle: string;
		repos: readonly OpenSourceRepo[];
		githubCta: string;
	};
	blog: {
		nav: string;
		title: string;
		description: string;
		latest: string;
		all: string;
		minutes: (n: number) => string;
		updated: string;
		/** "in Portuguese", for posts not written in the reader's language. */
		inLanguage: Record<Locale, string>;
		project: string;
		related: string;
		note: string;
		draft: string;
	};
	contact: {
		title: string;
		subtitle: string;
	};
	ui: {
		skip: string;
		copy: string;
		copied: string;
		location: string;
		indexTitle: string;
		colArea: string;
		colTools: string;
	};
	footer: {
		copyright: string;
		backToTop: string;
	};
}
