import type { MarkdownHeading } from "astro";

export type TocNode = {
  heading: MarkdownHeading;
  children: TocNode[];
};

/**
 * Turn Astro's flat `headings` array into a nested tree so the table of
 * contents can render collapsible sub-sections.
 *
 * Levels outside [minDepth, maxDepth] are ignored. Skipped levels are handled
 * gracefully (e.g. an h4 right under an h2 nests under that h2).
 */
export function buildTocTree(
  headings: MarkdownHeading[],
  minDepth = 2,
  maxDepth = 4
): TocNode[] {
  const items = headings.filter(
    h => h.depth >= minDepth && h.depth <= maxDepth
  );

  const tree: TocNode[] = [];
  const stack: TocNode[] = [];

  for (const heading of items) {
    const node: TocNode = { heading, children: [] };

    while (
      stack.length > 0 &&
      stack[stack.length - 1].heading.depth >= heading.depth
    ) {
      stack.pop();
    }

    if (stack.length === 0) {
      tree.push(node);
    } else {
      stack[stack.length - 1].children.push(node);
    }

    stack.push(node);
  }

  return tree;
}
