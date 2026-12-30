import { absoluteUrl, SITE } from "../config/site.ts";
import { LOCALE_HTML_LANG, LOCALES, type Locale } from "../i18n/config.ts";
import type { Translations } from "../i18n/types.ts";

/** One João Nobre and one site across every language and every post. */
export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export interface Alternate {
	locale: Locale;
	href: string;
	hreflang: string;
}

export function personNode(t: Translations) {
	return {
		"@type": "Person",
		"@id": PERSON_ID,
		name: SITE.author.name,
		alternateName: SITE.author.alternateName,
		givenName: SITE.author.givenName,
		familyName: SITE.author.familyName,
		url: SITE.url,
		jobTitle: t.meta.jobTitle,
		description: t.meta.shortDescription,
		image: absoluteUrl(SITE.ogImage),
		worksFor: {
			"@type": "Organization",
			name: SITE.author.worksFor.name,
			url: SITE.author.worksFor.url,
		},
		alumniOf: {
			"@type": "CollegeOrUniversity",
			name: "Instituto Federal de Alagoas",
		},
		address: {
			"@type": "PostalAddress",
			addressRegion: SITE.author.location.region,
			addressCountry: SITE.author.location.country,
		},
		knowsAbout: t.meta.keywords.slice(2),
		sameAs: SITE.author.sameAs,
	};
}

export function websiteNode() {
	return {
		"@type": "WebSite",
		"@id": WEBSITE_ID,
		url: `${SITE.url}/`,
		name: `${SITE.author.alternateName} | ${SITE.author.name}`,
		alternateName: SITE.author.alternateName,
		inLanguage: LOCALES.map((locale) => LOCALE_HTML_LANG[locale]),
		publisher: { "@id": PERSON_ID },
	};
}

/** Safe inside a <script>: a "</script>" in a title cannot end it. */
export function toJsonLd(graph: object): string {
	return JSON.stringify(graph).replace(/</g, "\\u003c");
}
