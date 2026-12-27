type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};

const text = (node: Node): string => node.value ?? (node.children ?? []).map(text).join("");

/**
 * rehype-pretty-code puts a fence's `title="..."` in a <figcaption>. We hand it
 * to the <pre> instead, so that <CodeBlock> can show it in its own header.
 */
export function rehypeCodeTitles() {
  return function walk(node: Node) {
    const caption = node.children?.find((child) => child.properties?.["data-rehype-pretty-code-title"] !== undefined);
    const pre = node.children?.find((child) => child.tagName === "pre");
    if (caption && pre) {
      pre.properties = { ...pre.properties, "data-title": text(caption) };
      node.children = node.children!.filter((child) => child !== caption);
    }
    node.children?.forEach(walk);
  };
}
