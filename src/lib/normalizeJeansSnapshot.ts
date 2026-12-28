import "server-only";
import DOMPurify from "isomorphic-dompurify";
import { jeansStylesHtml, jeansCustomizationHtml, jeansFaqHtml } from "./jeansPageSections";

/** Add the new source sections to older saved layouts, keeping existing CMS images and copy. */
export function normalizeJeansSnapshot(html: string): string {
  const root = DOMPurify.sanitize(html, { RETURN_DOM: true }) as HTMLElement;
  const headings = () => Array.from(root.querySelectorAll("h2"));
  const find = (pattern: RegExp) => headings().find((h) => pattern.test(h.textContent?.trim() || ""));
  const block = (h?: HTMLElement) => {
    if (!h) return null;
    return h.closest("section") || h.closest('[class~="py-20"], [class~="py-24"], [class~="py-28"]');
  };
  const factory = block(find(/Custom Jeans & Denim Production|Denim Manufacturing Capabilities|Jeans.*(?:Factory|Manufacturer)|Denim.*(?:Factory|Manufacturer)/i));
  if (factory) {
    if (!root.querySelector('[data-jeans-section="styles"]') && !find(/^Jeans We Manufacture$/i)) {
      factory.insertAdjacentHTML("beforebegin", jeansStylesHtml);
    }
    if (!root.querySelector('[data-jeans-section="customization"]') && !find(/^Customize Your Jeans from Fit to Finish$/i)) {
      factory.insertAdjacentHTML("afterend", jeansCustomizationHtml);
    }
  }
  const existingFaq = block(find(/Frequently Asked Questions.*Jeans/i));
  if (!existingFaq) {
    const cta = block(find(/Start Your Custom Jeans Project|Ready to Create Your.*(?:Jeans|Denim)/i));
    if (cta) cta.insertAdjacentHTML("beforebegin", jeansFaqHtml);
    else root.insertAdjacentHTML("beforeend", jeansFaqHtml);
  }
  root.querySelectorAll('[data-jeans-section="faq"] details[open]').forEach((detail) => detail.removeAttribute("open"));
  return root.innerHTML;
}
