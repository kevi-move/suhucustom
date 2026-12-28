/**
 * Service pages are rendered from CMS snapshots saved before the MOQ changed to
 * 30 pcs, so their copy still shows the old figures. Rewrite those phrases while
 * rendering instead of touching the saved CMS content.
 */
export function normalizeMoqCopy(html: string): string {
  return html
    .replace(/MOQ\s+as\s+low\s+as\s+(?:100|10)\s*PCS/gi, "MOQ from 30 pcs")
    .replace(/(?:100|10)\s*PCS\s*MOQ/gi, "30 PCS MOQ")
    .replace(/MOQ\s+of\s+(?:100|10)\s+pieces/gi, "MOQ of 30 pieces")
    .replace(/MOQ\s+from\s+(?:100|10)\s+(?:pcs|pieces)/gi, "MOQ from 30 pcs")
    .replace(/MOQ\s*:\s*(?:100|10)\s+(?:pcs|pieces)/gi, "MOQ: 30 pieces")
    .replace(/([Ff])rom\s+(?:100|10)\s+(?:pieces|pcs)/g, "$1rom 30 pieces")
    .replace(/([Aa])t\s+(?:100|10)\s+(?:pieces|pcs)/g, "$1t 30 pieces");
}
