import type { Post, PostData } from "./types.ts";

/** A valid published post, for tests. */
export function post(
	over: Partial<Omit<Post, "data">> & { data?: Partial<PostData> } = {},
): Post {
	const { data, ...rest } = over;
	return {
		key: "x",
		locale: "pt-br",
		body: 'Texto.\n\n<Piece alt="A" caption="C">\n\t<Demo />\n</Piece>\n',
		...rest,
		data: {
			title: "Título",
			description: "Uma frase que descreve o post com o tamanho mínimo.",
			slug: "x",
			publishedAt: new Date("2026-12-30"),
			original: true,
			draft: false,
			...data,
		},
	};
}
