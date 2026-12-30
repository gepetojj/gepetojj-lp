import { absoluteUrl, SITE } from "../../config/site.ts";
import type { Locale } from "../../i18n/config.ts";
import { editOutsideCode } from "./body.ts";
import { formatDate, postPath } from "./select.ts";
import type { Post } from "./types.ts";

const WORDS: Record<Locale, { by: string; piece: string; image: string }> = {
	"pt-br": { by: "Por", piece: "Peça interativa", image: "Imagem" },
	en: { by: "By", piece: "Interactive piece", image: "Image" },
	es: { by: "Por", piece: "Pieza interactiva", image: "Imagen" },
};

const ATTRIBUTES = `((?:\\s+[\\w-]+(?:=(?:"[^"]*"|'[^']*'|\\{[^}]*\\}))?)*)\\s*`;
const PIECE = new RegExp(`<Piece${ATTRIBUTES}>[\\s\\S]*?</Piece>`, "g");
const NOTE = new RegExp(`<Note${ATTRIBUTES}>([\\s\\S]*?)</Note>`, "g");

function attribute(source: string, name: string): string {
	const match = source.match(
		new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`),
	);
	return match?.[1] ?? match?.[2] ?? "";
}

/** The post without components, for readers that do not run the page. */
export function toMarkdown(post: Post): string {
	const words = WORDS[post.locale];
	const { title, description, publishedAt } = post.data;
	const body = editOutsideCode(post.body, (text) =>
		text
			.replace(/^(?:import|export)\s.*$/gm, "")
			.replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
			.replace(PIECE, (_, attributes) => {
				const alt = attribute(attributes, "alt").replace(/\.$/, "");
				return `[${words.piece}: ${alt}. ${attribute(attributes, "caption")}]`;
			})
			.replace(NOTE, (_, attributes, content: string) => {
				const label = attribute(attributes, "label");
				const inner = content.replace(/^\t/gm, "").trim();
				return label ? `**${label}**\n\n${inner}` : inner;
			})
			.replace(/!\[([^\]]*)\]\(\.[^)]*\)/g, `[${words.image}: $1]`),
	)
		.replace(/\n{3,}/g, "\n\n")
		.trim();

	return `# ${title}

> ${description}

${words.by} ${SITE.author.name} (${SITE.author.alternateName}), ${formatDate(publishedAt, post.locale)}.
${absoluteUrl(postPath(post))}

${body}
`;
}
