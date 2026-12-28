import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function HoodieCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Hoodies"
      title="Ready to Create Your"
      titleHighlight="Custom Hoodies"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
