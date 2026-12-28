import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function TshirtCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="T-shirts"
      title="Ready to Create Your"
      titleHighlight="Custom T-Shirts"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
