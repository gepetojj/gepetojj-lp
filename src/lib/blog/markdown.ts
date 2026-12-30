import type { Nodes } from "mdast";

import { absoluteUrl, SITE } from "../../config/site.ts";
import type { Locale } from "../../i18n/config.ts";
import { attributeOf, childrenOf, isComponent, parseBody } from "./body.ts";
import { formatDate, postPath } from "./select.ts";
import type { Post } from "./types.ts";

type Words = { by: string; piece: string; image: string };

const WORDS: Record<Locale, Words> = {
	"pt-br": { by: "Por", piece: "Peça interativa", image: "Imagem" },
	en: { by: "By", piece: "Interactive piece", image: "Image" },
	es: { by: "Por", piece: "Pieza interactiva", image: "Imagen" },
};

/** The source of `node`, with components turned into text. */
function toText(node: Nodes, source: string, words: Words): string {
	if (node.type === "mdxjsEsm") return "";
	if (
		node.type === "mdxFlowExpression" ||
		node.type === "mdxTextExpression"
	) {
		return "";
	}
	if (node.type === "image" && !/^(https?:)?\/\//.test(node.url)) {
		return `[${words.image}: ${node.alt}]`;
	}
	if (isComponent(node, "Piece")) {
		const alt = (attributeOf(node, "alt") ?? "").replace(/\.$/, "");
		return `[${words.piece}: ${alt}. ${attributeOf(node, "caption") ?? ""}]`;
	}

	const children = childrenOf(node);
	const start = node.position?.start.offset ?? 0;
	const end = node.position?.end.offset ?? source.length;
	let text = "";
	let at = start;
	for (const child of children) {
		const from = child.position?.start.offset ?? at;
		text += source.slice(at, from) + toText(child, source, words);
		at = child.position?.end.offset ?? from;
	}
	text += source.slice(at, end);

	if (isComponent(node, "Note")) {
		const first = children[0]?.position?.start.offset ?? end;
		const inner = text
			.slice(first - start)
			.replace(/<\/Note>$/, "")
			.replace(/^\t/gm, "")
			.trim();
		const label = attributeOf(node, "label");
		return label ? `**${label}**\n\n${inner}` : inner;
	}
	return text;
}

/** The post without components, for readers that do not run the page. */
export function toMarkdown(post: Post): string {
	const words = WORDS[post.locale];
	const { title, description, publishedAt } = post.data;
	const body = toText(parseBody(post.body), post.body, words)
		.replace(/\n{3,}/g, "\n\n")
		.trim();

	return `# ${title}

> ${description}

${words.by} ${SITE.author.name} (${SITE.author.alternateName}), ${formatDate(publishedAt, post.locale)}.
${absoluteUrl(postPath(post))}

${body}
`;
}
