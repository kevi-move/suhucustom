import { OUR_FACTORY_DEFAULTS } from "@/lib/ourFactory";
import { ABOUT_US_DEFAULTS, FAQ_DEFAULTS } from "@/lib/aboutUsDefaults";
import { deepMerge } from "@/lib/deepMerge";
import { CONTACT_PAGE_DEFAULTS } from "@/lib/contactPageDefaults";
import { LLM_INSTRUCTIONS_DEFAULTS } from "@/lib/llmInstructionsDefaults";

export type EditablePageSlug = "/" | "/services" | "/about-us" | "/our-factory" | "/contact-us" | "/blog" | "/llm-instructions";

export const CMS_PAGE_SLUGS: EditablePageSlug[] = ["/", "/services", "/about-us", "/our-factory", "/contact-us", "/blog", "/llm-instructions"];

/** English defaults for CMS-backed page copy (used for display + DeepL bootstrap). */
export const PAGE_CONTENT_DEFAULTS: Record<EditablePageSlug, Record<string, unknown>> = {
  "/our-factory": OUR_FACTORY_DEFAULTS,
  "/": {
    hero: {
      eyebrow: "Custom Apparel Manufacturing",
      title: "Reliable garment factory for global brands & startups",
      subtitle:
        "From design development to bulk production, Suhu Custom helps you turn ideas into high-quality collections – with flexible MOQ, stable lead time and factory-direct pricing.",
      primaryCtaText: "Request a Custom Quote",
      primaryCtaHref: "/contact-us/",
      secondaryCtaText: "View Manufacturing Services",
      secondaryCtaHref: "/services/t-shirts/",
      heroImage: "/generated/home/hero.png",
    },
    factoryIntro: {
      image: "/generated/home/factory-intro.png",
      image2:
        "/generated/about-us/suhucustom-small-garment-production-process-quality-inspection.png",
      image3: "/generated/about-us/suhucustom-two-sisters-garment-factory-story-dongguan.png",
      image4:
        "/images/blog/10-best-china-clothing-factory-options/china-clothing-factory-custom-apparel-hero.png",
      image5:
        "/images/blog/10-best-china-clothing-factory-options/china-clothing-factory-quality-control-workflow.png",
      image6:
        "/images/blog/10-best-china-clothing-factory-options/china-clothing-factory-supplier-options-comparison.png",
      image7:
        "/images/blog/10-best-china-clothing-factory-options/custom-apparel-logo-methods-embroidery-printing-heat-transfer.png",
      mapImage: "/brand/factory-world-map.svg",
      overlayTitle: "Your Reliable Apparel Manufacturing Partner",
      overlaySubtitle: "In‑house sampling, cutting, sewing & QC for stable quality.",
      eyebrow: "About Our Factory",
      title: "Apparel factory built for brands that care about quality, lead time and communication.",
      body: "Based in China, Suhu Custom focuses on export‑oriented garment manufacturing for Europe and North America. We speak the same language as your buying team – clear specs, transparent costs and predictable timelines.",
      stat1Label: "Our Own Factory",
      stat1Value: "100 m²",
      stat1Detail: "In-house garment production, backed by an established supplier network.",
      stat2Label: "Minimum Order",
      stat2Value: "MOQ from 30 pcs",
      stat2Detail: "Start from 30 pieces; style, color, and unit details are confirmed in your quote.",
      stat3Label: "Quality Control",
      stat3Value: "Checks Against Approved Samples",
      stat3Detail: "Materials, measurements, stitching, decoration, and packaging checked to agreed requirements.",
      stat4Label: "Supply Chain Support",
      stat4Value: "OEM · ODM · Private Label",
      stat4Detail: "Material sourcing and manufacturing coordination across industries.",
      ctaText: "Learn More About Our Factory",
    },
    howWeWork: {
      eyebrow: "Partnership Flow",
      title: "How to Work With Us",
      subtitle: "A straightforward process from your first requirements to finished products.",
      step1Title: "Share Your Requirements",
      step1Body:
        "Send us your tech pack, reference images, product specifications or initial idea. We’ll review what you need and clarify the key details for production.",
      step2Title: "Review, Quote & Sample",
      step2Body:
        "We review your requirements, prepare a project quotation and develop a sample based on the confirmed specifications.",
      step3Title: "Approve Your Product",
      step3Body:
        "Review the sample, provide feedback and confirm the final specifications before production begins.",
      step4Title: "Bulk Production & Delivery",
      step4Body:
        "Once approved, your product moves into bulk production. Finished goods are checked according to the project requirements before delivery.",
      ctaText: "Request a Custom Quote",
    },
    categories: {
      title: "Core Product Categories",
      subtitle:
        "Browse all apparel categories we manufacture. Each tile links directly to a detailed service page with fabrics, MOQ and customization options.",
      viewDetails: "View service details",
      taglines: {
        "t-shirts": "Soft cotton bases with sharp, durable prints.",
        "hoodies-sweatshirts": "Heavyweight fleece, clean sewing and stable fit.",
        "activewear-athleisure": "Quick‑dry, 4‑way stretch, anti‑pilling fabrics.",
        "gym-sportswear": "Moisture‑wicking performance knits for training use.",
        leggings: "Squat‑proof opacity with high‑recovery stretch.",
        "jeans-denim": "Consistent washing, strong stitching and true sizing.",
        "underwear-bras": "Seamless construction with skin‑friendly materials.",
        swimwear: "Shape‑holding stretch with chlorine‑resistant prints.",
        "hats-headwear": "Clean embroidery and crisp logo placement.",
        socks: "High needle count, soft handfeel and firm rib.",
        "neck-gaiters": "Breathable, all‑over print with smooth edges.",
        "leather-goods": "Precise edge painting and neat top‑stitching.",
        uniforms: "Color‑fast, wrinkle‑resistant fabrics for daily wear.",
        "baby-kids-clothing": "Gentle, comfortable fabrics with safe trims.",
        towels: "High‑GSM loops for strong absorption and softness.",
        "cushion-covers": "Shape‑stable fabric and clean hidden zippers.",
        default: "Factory‑level sewing quality and consistent sizing.",
      },
    },
    trust: {
      eyebrow: "Social Proof",
      title: "Trusted by global brands & customers",
      subtitle:
        "Real feedback and real partnerships from Europe, North America and beyond. Our clients rely on us for consistent quality, honest communication and on‑time delivery.",
      footnote: "* Click images to view in full size (optional lightbox can be added later).",
      logosLabel: "Selected brands & retailers we work with",
      reviews: [],
    },
    caseStudies: {
      eyebrow: "Case Studies",
      title: "Case Studies | Our Successful Projects",
      subtitle:
        "Real projects showing how we support brands from idea to finished product across different apparel categories.",
      clientBriefLabel: "Client brief",
      highlightsLabel: "Key highlights",
      outcomeLabel: "Outcome",
      viewDetails: "View Details",
      footerNote: "Fits your category? We can create a similar project.",
      cases: [],
    },
    cta: {
      title: "Let's build your next collection together.",
      subtitle:
        "Start from 30 pieces with affordable paid sampling and fast turnaround. Share your design, quantity, and target delivery date for a project quote.",
      primaryCtaText: "Get a Factory Quote",
      primaryCtaHref: "/contact-us/",
      secondaryCtaText: "Explore Manufacturing Services",
      secondaryCtaHref: "/services/",
      backgroundImage: "/generated/home/cta-background.png",
    },
    faqs: { ...FAQ_DEFAULTS },
  },
  "/services": {
    hero: {
      title: "Our Services",
      subtitle:
        "Comprehensive apparel manufacturing for every category. Browse by category or find your product below.",
    },
  },
  "/about-us": ABOUT_US_DEFAULTS,
  "/contact-us": CONTACT_PAGE_DEFAULTS,
  "/llm-instructions": LLM_INSTRUCTIONS_DEFAULTS,
  "/blog": {
    hero: {
      eyebrow: "SuhuCustom Blog",
      titlePart1: "Expert insights.",
      titlePart2: "Practical techniques.",
      titlePart3: "Industry trends.",
      subtitle:
        "Created for apparel brands and manufacturing professionals — actionable knowledge on custom production, sourcing, and quality you can apply directly.",
      heroImage: "/blog/placeholder.svg",
    },
    listing: {
      title: "Latest Articles",
      subtitle: "Manufacturing tips, MOQ guides, and updates from our Dongguan team.",
    },
    cta: {
      eyebrow: "Ready to produce?",
      title: "Turn your apparel idea into a real collection",
      subtitle:
        "Get a quote for custom hoodies, uniforms, caps, and more - flexible MOQ and hands-on support from our Humen, Dongguan team.",
      primaryButton: "Start Your Project",
      secondaryButton: "View Services",
    },
  },
};

export function getPageContentDefaults(pageSlug: string): Record<string, unknown> {
  return (PAGE_CONTENT_DEFAULTS as Record<string, Record<string, unknown>>)[pageSlug] ?? {};
}

export function mergePageContent(
  pageSlug: string,
  dbContent: Record<string, unknown>
): Record<string, unknown> {
  const defaults = getPageContentDefaults(pageSlug);
  if (Object.keys(defaults).length === 0) return dbContent;
  if (Object.keys(dbContent).length === 0) return structuredClone(defaults);
  return deepMerge(structuredClone(defaults), dbContent) as Record<string, unknown>;
}
