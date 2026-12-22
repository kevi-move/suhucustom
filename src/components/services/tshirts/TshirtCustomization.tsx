"use client";

import ServiceCustomizationPanel from "@/components/services/ServiceCustomizationPanel";
import { TSHIRT_CUSTOMIZATION_OPTIONS } from "./TshirtCustomizationOptions";

export default function TshirtCustomization() {
  return (
    <ServiceCustomizationPanel options={TSHIRT_CUSTOMIZATION_OPTIONS} productCategory="T-shirts" />
  );
}
