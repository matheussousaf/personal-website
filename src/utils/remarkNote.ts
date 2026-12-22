import type { remark } from "remark";

type Root = ReturnType<ReturnType<typeof remark>["parse"]>;

const MARKER = /^\[!(NOTE|ASK)\] /;

/**
 * Turns a blockquote whose first paragraph is `[!NOTE] label` into a
 * collapsed <details>, with the label as its <summary>. `[!ASK] question`
 * does the same for a question in a list, styled as body text.
 */
export function remarkNote() {
  return (tree: Root) => {
    for (const node of tree.children) {
      if (node.type !== "blockquote") continue;

      const label = node.children[0];
      if (label?.type !== "paragraph") continue;

      const text = label.children[0];
      const match = text?.type === "text" && MARKER.exec(text.value);
      if (!match) continue;

      text.value = text.value.slice(match[0].length);
      label.data = { ...label.data, hName: "summary" };
      node.data = {
        ...node.data,
        hName: "details",
        hProperties: { dataKind: match[1].toLowerCase() },
      };
    }
  };
}
