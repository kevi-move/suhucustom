import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function TowelCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Towels"
      title="Ready to Create Your"
      titleHighlight="Custom Towels"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
