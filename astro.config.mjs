// @ts-check

import { globSync, readFileSync } from "node:fs";

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// src/pages/sitemap-blog.xml.ts lists the posts, whose addresses are translated
const blogIsLive = globSync("src/content/blog/*/*.mdx").some((file) =>
	/^draft:\s*false\s*$/m.test(readFileSync(file, "utf8")),
);

// https://astro.build/config
export default defineConfig({
	site: "https://gepetojj.com",

	i18n: {
		locales: ["pt-br", "en", "es"],
		defaultLocale: "pt-br",
		routing: {
			prefixDefaultLocale: false,
		},
	},

	markdown: {
		// colours in src/styles/blog.css, from the tokens
		shikiConfig: { theme: "css-variables" },
		// one label for the three languages; only screen readers get it
		remarkRehype: {
			footnoteLabel: "Notas / Notes",
			footnoteBackLabel: "Voltar / Back",
		},
	},

	vite: {
		plugins: [tailwindcss()],
	},

	integrations: [
		mdx(),
		sitemap({
			filter: (page) => !/\/blog\//.test(page),
			customSitemaps: blogIsLive
				? ["https://gepetojj.com/sitemap-blog.xml"]
				: [],
			i18n: {
				defaultLocale: "pt-br",
				locales: {
					"pt-br": "pt-BR",
					en: "en",
					es: "es",
				},
			},
		}),
	],
	adapter: vercel(),
});
