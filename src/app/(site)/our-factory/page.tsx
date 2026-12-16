import { getPageContent } from "@/lib/pageContent";
import { getCmsModeEnabled } from "@/lib/cmsMode";
import { resolvePageMetadata } from "@/lib/resolvePageMetadata";
import OurFactoryPageClient from "./OurFactoryPageClient";

export async function generateMetadata() {
  return resolvePageMetadata("/our-factory");
}

export default async function OurFactoryPage() {
  const [{ content: displayContent }, { content: englishContent }, modeEnabled] = await Promise.all([
    getPageContent("/our-factory"),
    getPageContent("/our-factory", "en"),
    getCmsModeEnabled(),
  ]);
  return <OurFactoryPageClient displayContent={displayContent} englishContent={englishContent} modeEnabled={modeEnabled} />;
}
