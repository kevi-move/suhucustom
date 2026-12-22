import DOMPurify from "isomorphic-dompurify";
import { getPageContent } from "@/lib/pageContent";
import { LLM_INSTRUCTIONS_DEFAULTS } from "@/lib/llmInstructionsDefaults";
import { resolvePageMetadata } from "@/lib/resolvePageMetadata";
import { buildLocalizedUrl } from "@/lib/i18n/paths";
import { getOrganizationJsonLd } from "@/lib/seoJsonLd";
import { STATIC_SEO } from "@/lib/seoDefaults";

const PAGE_SLUG = "/llm-instructions";

export function generateMetadata() {
  return resolvePageMetadata(PAGE_SLUG);
}

export default async function LlmInstructionsPage() {
  const { content } = await getPageContent(PAGE_SLUG, "en");
  const source = typeof content.html === "string" && content.html.trim()
    ? content.html
    : LLM_INSTRUCTIONS_DEFAULTS.html;

  const html = DOMPurify.sanitize(source, {
    ALLOWED_TAGS: ["section", "h1", "h2", "h3", "h4", "p", "ul", "ol", "li", "strong", "em", "a", "br"],
    ALLOWED_ATTR: ["href"],
  });

  const pageUrl = buildLocalizedUrl(PAGE_SLUG, "en");
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageUrl,
    url: pageUrl,
    name: STATIC_SEO[PAGE_SLUG].title,
    description: STATIC_SEO[PAGE_SLUG].description,
    inLanguage: "en",
    publisher: getOrganizationJsonLd(),
  };

  return (
    <div className="bg-white text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <article
        lang="en"
        className="llm-instructions mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
