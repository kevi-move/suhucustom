import "server-only";
import DOMPurify from "isomorphic-dompurify";
import { TSHIRT_CUSTOMIZATION_OPTIONS } from "@/components/services/tshirts/TshirtCustomizationOptions";

function repairCustomization(root: HTMLElement) {
  const section = root.querySelector<HTMLElement>('[data-vedit-customization-root="true"]');
  if (!section || section.querySelector("[data-vedit-customization-detail]")) return;

  const activeTab = section.querySelector<HTMLButtonElement>(
    '[data-vedit-customization-tab][aria-pressed="true"]'
  );
  const activeId = activeTab?.dataset.veditCustomizationTab;
  const existing = section.querySelector<HTMLElement>("div.rounded-2xl.border.bg-white");
  const column = existing?.parentElement;
  if (!existing || !column || !activeId) return;

  column.classList.add("relative");
  existing.dataset.veditCustomizationDetail = activeId;
  existing.classList.add("relative");
  existing.setAttribute("aria-hidden", "false");

  for (const option of TSHIRT_CUSTOMIZATION_OPTIONS) {
    if (option.id === activeId) continue;

    const detail = existing.cloneNode(true) as HTMLElement;
    detail.dataset.veditCustomizationDetail = option.id;
    detail.classList.remove("relative");
    detail.classList.add("pointer-events-none", "absolute", "inset-0", "opacity-0");
    detail.setAttribute("aria-hidden", "true");

    const title = detail.querySelector("h3");
    const list = detail.querySelector("ul");
    const note = detail.querySelector("p");
    const link = detail.querySelector("a");
    if (title) title.textContent = option.category;
    if (note) note.textContent = option.note;
    if (link) link.textContent = option.cta;
    if (list) {
      const itemTemplate = list.querySelector("li");
      if (itemTemplate) {
        list.replaceChildren(...option.highlights.map((highlight) => {
          const item = itemTemplate.cloneNode(true) as HTMLElement;
          const bullet = item.querySelector("span");
          item.replaceChildren();
          if (bullet) item.append(bullet);
          item.append(highlight);
          return item;
        }));
      }
    }

    column.append(detail);
  }
}

function repairFeatures(root: HTMLElement) {
  const heading = Array.from(root.querySelectorAll("h2")).find(
    (node) => node.textContent?.trim() === "Why Brands Choose SuhuCustom"
  );
  const section = heading?.closest("div.mx-auto");
  const scroller = section?.querySelector<HTMLElement>(".overflow-x-auto");
  if (!section || !scroller) return;

  section.setAttribute("data-vedit-features-root", "true");
  scroller.dataset.veditFeaturesScroller = "true";
  section.querySelector('[aria-label="Scroll left"]')?.setAttribute("data-vedit-features-scroll", "left");
  section.querySelector('[aria-label="Scroll right"]')?.setAttribute("data-vedit-features-scroll", "right");

  const link = Array.from(section.querySelectorAll("a")).find(
    (node) => node.textContent?.trim().toLowerCase() === "see all services"
  );
  if (!link) return;
  const button = root.ownerDocument.createElement("button");
  button.type = "button";
  button.className = link.className;
  button.textContent = "Get a quote";
  button.dataset.veditQuote = "true";
  button.dataset.veditQuoteTitle = "Get a Quote";
  button.dataset.veditQuoteCategory = "T-shirts";
  link.replaceWith(button);
}

function closeFaqs(root: HTMLElement) {
  const heading = Array.from(root.querySelectorAll("h2")).find(
    (node) => node.textContent?.trim() === "Frequently Asked Questions About Custom T-Shirts"
  );
  heading?.closest("section")?.querySelectorAll('button[aria-expanded="true"]').forEach((button) => {
    button.setAttribute("aria-expanded", "false");
    button.querySelector("svg")?.classList.remove("rotate-180");
    button.nextElementSibling?.classList.remove("grid-rows-[1fr]");
    button.nextElementSibling?.classList.add("grid-rows-[0fr]");
  });
}

/** Restore interaction markup missing from legacy saved T-shirt pages before rendering. */
export function normalizeTshirtSnapshot(html: string): string {
  const root = DOMPurify.sanitize(html, {
    RETURN_DOM: true,
  }) as HTMLElement;
  repairCustomization(root);
  repairFeatures(root);
  closeFaqs(root);
  return root.innerHTML;
}
