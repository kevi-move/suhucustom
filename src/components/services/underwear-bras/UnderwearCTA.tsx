import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function UnderwearCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Underwear & Bras"
      title="Ready to Create Your"
      titleHighlight="Custom Underwear"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
