import "server-only";
import DOMPurify from "isomorphic-dompurify";

/**
 * Service pages are rendered from CMS snapshots saved before the MOQ changed to
 * 30 pcs, so their copy still shows the old figures. Rewrite those phrases while
 * rendering instead of touching the saved CMS content.
 */
const PHRASES: Array<[RegExp, string]> = [
  [/MOQ\s+as\s+low\s+as\s+(?:100|10)\s*PCS/gi, "MOQ from 30 pcs"],
  [/(?:100|10)\s*PCS\s*MOQ/gi, "30 PCS MOQ"],
  [/MOQ\s+of\s+(?:100|10)\s+(?:pieces|pcs)/gi, "MOQ of 30 pieces"],
  [/MOQ\s+from\s+(?:100|10)\s+(?:pcs|pieces)/gi, "MOQ from 30 pcs"],
  [/MOQ\s*:\s*(?:100|10)\s+(?:pcs|pieces)/gi, "MOQ: 30 pieces"],
  [/([Ff])rom\s+(?:100|10)\s+(?:pieces|pcs)/g, "$1rom 30 pieces"],
  [/([Aa])t\s+(?:100|10)\s+(?:pieces|pcs)/g, "$1t 30 pieces"],
];

const LEGACY_MOQ_VALUES = new Set(["10", "100"]);

/** Rewrite legacy MOQ figures, including snapshot badges split across elements. */
export function normalizeMoqCopy(html: string): string {
  const root = DOMPurify.sanitize(html, { RETURN_DOM: true }) as HTMLElement;
  const doc = root.ownerDocument ?? document;

  root.querySelectorAll("p").forEach((paragraph) => {
    const text = (paragraph.textContent ?? "").trim();
    const match = /^(\d{1,4})\s*PCS$/i.exec(text);
    if (!match || !LEGACY_MOQ_VALUES.has(match[1])) return;
    const next = paragraph.nextElementSibling;
    if (!next || !/MOQ/i.test(next.textContent ?? "")) return;
    paragraph.textContent = "30 PCS";
  });

  const walker = doc.createTreeWalker(root, 4);
  const textNodes: Text[] = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);

  textNodes.forEach((node) => {
    const original = node.nodeValue ?? "";
    if (!/MOQ|PCS|pieces/i.test(original)) return;
    const next = PHRASES.reduce((acc, [pattern, value]) => acc.replace(pattern, value), original);
    if (next !== original) node.nodeValue = next;
  });

  return root.innerHTML;
}
