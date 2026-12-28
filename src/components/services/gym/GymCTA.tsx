import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function GymCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Gym Sportswear"
      title="Ready to Create Your"
      titleHighlight="Custom Gym Wear"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
