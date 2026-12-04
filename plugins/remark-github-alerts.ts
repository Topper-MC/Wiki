import type { BlockContent, Blockquote } from "mdast";
import type { MdastPluginDefinition } from "satteri";

const alertTypeMap: Record<string, { type: string; title: string }> = {
  NOTE: { type: "info", title: "Note" },
  TIP: { type: "idea", title: "Tip" },
  IMPORTANT: { type: "warning", title: "Important" },
  WARNING: { type: "warning", title: "Warning" },
  CAUTION: { type: "error", title: "Caution" },
};

const ALERT = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]([^\n]*)(?:\n([\s\S]*))?$/i;

/** GitHub alert blockquotes (`> [!NOTE]`) as Fumadocs `<Callout>` elements. */
export function remarkGithubAlerts(): MdastPluginDefinition {
  return {
    name: "github-alerts",
    blockquote(node: Readonly<Blockquote>, ctx) {
      const [first, ...rest] = node.children;
      if (first?.type !== "paragraph") return;

      const [inline, ...inlines] = first.children;
      if (inline?.type !== "text") return;

      const match = inline.value.match(ALERT);
      if (!match) return;

      const [, rawType = "", inlineTitle = "", restOfFirstText] = match;
      const config = alertTypeMap[rawType.toUpperCase()] ?? { type: "info", title: rawType };
      const title = inlineTitle.trim() || config.title;

      const remaining = restOfFirstText ? [{ ...inline, value: restOfFirstText }] : [];
      const inlineContent = [...remaining, ...inlines];
      const children: BlockContent[] = inlineContent.length > 0
        ? [{ ...first, children: inlineContent }]
        : [];

      ctx.replaceNode(node, {
        type: "mdxJsxFlowElement",
        name: "Callout",
        attributes: [
          { type: "mdxJsxAttribute", name: "type", value: config.type },
          { type: "mdxJsxAttribute", name: "title", value: title },
        ],
        children: [...children, ...rest],
      });
    },
  };
}
