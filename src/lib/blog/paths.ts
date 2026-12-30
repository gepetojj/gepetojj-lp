import { DEFAULT_LOCALE, LOCALES, type Locale } from "../../i18n/config.ts";

/** The [...locale] segment: nothing for Portuguese. */
export function localeParam(locale: Locale): string | undefined {
	return locale === DEFAULT_LOCALE ? undefined : locale;
}

/** One path per language, or none while the blog has no posts. */
export function localePaths(posts: unknown[]) {
	if (posts.length === 0) return [];
	return LOCALES.map((locale) => ({
		params: { locale: localeParam(locale) },
		props: { locale },
	}));
}
