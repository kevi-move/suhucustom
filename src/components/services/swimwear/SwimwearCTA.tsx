import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function SwimwearCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Swimwear"
      title="Ready to Create Your"
      titleHighlight="Custom Swimwear"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
