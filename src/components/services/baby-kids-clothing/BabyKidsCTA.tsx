import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function BabyKidsCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Baby & Kids Clothing"
      title="Ready to Create Your"
      titleHighlight="Custom Kids Wear"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
