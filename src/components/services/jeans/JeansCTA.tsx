import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function JeansCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Jeans"
      title="Ready to Create Your"
      titleHighlight="Custom Jeans"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
