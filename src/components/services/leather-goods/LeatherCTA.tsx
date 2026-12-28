import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function LeatherCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Leather Goods"
      title="Ready to Create Your"
      titleHighlight="Custom Leather Products"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
