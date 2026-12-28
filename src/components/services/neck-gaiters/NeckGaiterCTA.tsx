import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function NeckGaiterCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Neck Gaiters"
      title="Ready to Create Your"
      titleHighlight="Custom Neck Gaiters"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
