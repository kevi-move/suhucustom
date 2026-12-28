import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function HatCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Hats & Headwear"
      title="Ready to Create Your"
      titleHighlight="Custom Headwear"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
