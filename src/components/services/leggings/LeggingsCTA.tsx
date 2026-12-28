import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function LeggingsCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Leggings"
      title="Ready to Create Your"
      titleHighlight="Custom Leggings"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
