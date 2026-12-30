import { z } from "astro/zod";

// not z.coerce.date() alone: it reads a blank field as 1 January 1970
const day = z
	.union([z.date(), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)], {
		error: "use uma data AAAA-MM-DD, ou apague o campo se for opcional",
	})
	.pipe(z.coerce.date());

export const frontmatter = z
	.object({
		title: z.string().min(1).max(90),
		description: z.string().min(50).max(160),
		slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
		publishedAt: day,
		updatedAt: day.optional(),
		original: z.boolean().default(false),
		draft: z.boolean().default(true),
		project: z.string().optional(),
	})
	.strict()
	.refine(
		({ publishedAt, updatedAt }) => !updatedAt || updatedAt >= publishedAt,
		{ path: ["updatedAt"], error: "é anterior a publishedAt" },
	);
