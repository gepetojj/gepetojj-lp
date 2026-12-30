import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

import { frontmatter } from "./lib/blog/frontmatter";

const blog = defineCollection({
	// src/content/blog/<key>/<locale>.mdx; other names fail in lib/blog/rules.ts
	loader: glob({
		pattern: "*/*.mdx",
		base: "./src/content/blog",
		generateId: ({ entry }) => entry.replace(/\.mdx$/, ""),
	}),
	schema: frontmatter,
});

export const collections = { blog };
