import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function SockCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Socks"
      title="Ready to Create Your"
      titleHighlight="Custom Socks"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
