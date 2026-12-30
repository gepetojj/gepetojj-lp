import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
	// src/content/blog/<key>/<locale>.mdx
	loader: glob({
		pattern: "*/{pt-br,en,es}.mdx",
		base: "./src/content/blog",
		generateId: ({ entry }) => entry.replace(/\.mdx$/, ""),
	}),
	schema: z
		.object({
			title: z.string().min(1).max(90),
			description: z.string().min(50).max(160),
			slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
			publishedAt: z.coerce.date(),
			updatedAt: z.coerce.date().optional(),
			original: z.boolean().default(false),
			draft: z.boolean().default(true),
			project: z.string().optional(),
		})
		.strict(),
});

export const collections = { blog };
