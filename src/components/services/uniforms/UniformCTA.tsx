import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";
import ServiceQuoteCTA from "@/components/services/ServiceQuoteCTA";

export default function UniformCTA() {
  return (
    <ServiceQuoteCTA
      productCategory="Uniforms"
      title="Ready to Create Your"
      titleHighlight="Custom Uniforms"
      subtitle={MANUFACTURING_COPY.quote}
    />
  );
}
