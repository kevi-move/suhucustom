import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function CushionCoverCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Cushion Covers"
      title="Ready to Create Your"
      titleHighlight="Custom Cushion Covers"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
