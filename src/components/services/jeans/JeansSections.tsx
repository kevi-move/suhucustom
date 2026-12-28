import { jeansStylesHtml, jeansCustomizationHtml, jeansFaqHtml } from "@/lib/jeansPageSections";

export function JeansStyles() {
  return <div dangerouslySetInnerHTML={{ __html: jeansStylesHtml }} />;
}

export function JeansFitToFinish() {
  return <div dangerouslySetInnerHTML={{ __html: jeansCustomizationHtml }} />;
}

export function JeansFAQ() {
  return <div dangerouslySetInnerHTML={{ __html: jeansFaqHtml }} />;
}
