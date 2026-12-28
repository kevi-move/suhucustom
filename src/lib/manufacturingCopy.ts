/** Owner-confirmed business facts. CMS overrides are edited separately. */
export const MANUFACTURING_COPY = {
  moq: "MOQ from 30 pcs",
  workshop: "100 m²",
  sampling: "Affordable Paid Samples",
  samplingDetail:
    "We offer paid sample development at an affordable price. Sample and shipping costs are quoted before work begins.",
  delivery:
    "Fast turnaround, with sampling and bulk production scheduled separately. We confirm the delivery date after reviewing your design, materials, quantity, and destination.",
  network:
    "Our own 100 m² garment factory and established supplier network support custom manufacturing across a wide range of industries and product categories. We match materials and production processes to your project requirements.",
  quote:
    "Start with 30 pieces. Send your design, quantity, and target delivery date for a quote. Affordable paid sampling and coordinated production help you move quickly from idea to finished product.",
  footnote: "MOQ from 30 pcs · Affordable paid sampling · Fast turnaround",
  quality:
    "We check materials, measurements, stitching, decoration, and packaging against the approved sample and agreed product specifications.",
} as const;

export const MANUFACTURING_STATS = [
  { icon: "✓", value: "30 pcs", label: "Minimum Order" },
  { icon: "⌂", value: "100 m²", label: "Our Own Garment Factory" },
  { icon: "✂", value: "Paid Samples", label: "Affordable Product Development" },
  { icon: "→", value: "Fast Turnaround", label: "Schedule Confirmed for Your Order" },
];
