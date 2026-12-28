import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function ActivewearCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Activewear"
      title="Ready to Create Your"
      titleHighlight="Custom Activewear"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
