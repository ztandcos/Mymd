import type { Root } from "hast";
import { visit } from "unist-util-visit";

/**
 * rehype 插件：给每个 HTML 元素加上 data-line 属性
 * 这样预览区的元素就知道自己对应源码的第几行
 */
export function rehypeLineNumbers() {
  return (tree: Root) => {
    visit(tree, "element", (node) => {
      const position = node.position;
      if (position && position.start) {
        node.properties = node.properties || {};
        (node.properties as Record<string, unknown>)["data-line"] = position.start.line;
      }
    });
  };
}
