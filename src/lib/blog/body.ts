import type { Nodes, Root, RootContent } from "mdast";
import type { MdxJsxFlowElement, MdxJsxTextElement } from "mdast-util-mdx";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import { unified } from "unified";

export type Component = MdxJsxFlowElement | MdxJsxTextElement;

const parser = unified().use(remarkParse).use(remarkGfm).use(remarkMdx);

/** The body as Astro reads it. Throws when it is not valid MDX. */
export function parseBody(body: string): Root {
	return parser.parse(body);
}

export function childrenOf(node: Nodes): RootContent[] {
	return "children" in node ? (node.children as RootContent[]) : [];
}

export function* walk(node: Nodes): Generator<Nodes> {
	yield node;
	for (const child of childrenOf(node)) yield* walk(child);
}

export function isComponent(node: Nodes, name: string): node is Component {
	return (
		(node.type === "mdxJsxFlowElement" ||
			node.type === "mdxJsxTextElement") &&
		node.name === name
	);
}

/** A quoted attribute; undefined when absent, null when it is an expression. */
export function attributeOf(
	node: Component,
	name: string,
): string | null | undefined {
	const found = node.attributes.find(
		(item) => item.type === "mdxJsxAttribute" && item.name === name,
	);
	if (!found) return undefined;
	return typeof found.value === "string" ? found.value : null;
}
