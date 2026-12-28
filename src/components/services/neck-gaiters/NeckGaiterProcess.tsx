import { resolveImageSrc } from "@/lib/imageFallback";
const steps = [
  {
    step: "01",
    title: "Design & Artwork",
    description:
      "Our design team converts your artwork into a print-ready template optimized for sublimation.",
    image: "YOUR_NG_PROCESS_DESIGN_IMAGE_URL",
  },
  {
    step: "02",
    title: "Fabric Preparation",
    description:
      "White polyester microfiber is pre-treated and cut to size, ensuring optimal ink absorption.",
    image: "YOUR_NG_PROCESS_FABRIC_IMAGE_URL",
  },
  {
    step: "03",
    title: "Sublimation Printing",
    description:
      "High-resolution dye-sublimation transfers your design permanently into the fabric fibers.",
    image: "YOUR_NG_PROCESS_PRINT_IMAGE_URL",
  },
  {
    step: "04",
    title: "Cutting & Sewing",
    description:
      "For cut-and-sewn gaiters, cutting and overlock stitching form the tube. Any tubular-knit option is specified separately in the approved sample.",
    image: "YOUR_NG_PROCESS_SEWING_IMAGE_URL",
  },
  {
    step: "05",
    title: "Quality Inspection",
    description:
      "Each gaiter is inspected for print accuracy, color consistency, stitching, and fabric defects.",
    image: "YOUR_NG_PROCESS_QC_IMAGE_URL",
  },
  {
    step: "06",
    title: "Packaging & Shipping",
    description:
      "Individual packaging and bulk consolidation for air/sea freight worldwide.",
    image: "YOUR_NG_PROCESS_SHIPPING_IMAGE_URL",
  },
];

export default function NeckGaiterProcess() {
  return (
    <div className="bg-slate-900 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">
            Production Process
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            From Concept to Delivery
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            A transparent, 6-step workflow that ensures quality at every stage
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.step}
              className="group overflow-hidden rounded-2xl border border-slate-700 bg-slate-800/60 backdrop-blur transition hover:border-amber-500/50 hover:bg-slate-800"
            >
              <div className="relative h-48 overflow-hidden bg-slate-700">
                <img
                  src={resolveImageSrc(s.image)}
                  alt={s.title}
                  className="h-full w-full object-cover opacity-80 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-sm font-bold text-white shadow-lg">
                  {s.step}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
