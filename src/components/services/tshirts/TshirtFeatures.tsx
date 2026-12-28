"use client";
import { resolveImageSrc } from "@/lib/imageFallback";

import { useRef } from "react";
import { QuoteButton } from "@/components/contact/QuoteButton";

const features = [
  {
    title: "Premium Fabric Sourcing",
    description:
      "We source ring-spun cotton and performance blends for softness, durability, and color retention.",
    image: "/generated/services/t-shirts/custom-t-shirt-premium-fabric-sourcing-cotton-jersey.png",
  },
  {
    title: "Precision Stitching",
    description:
      "Reinforced shoulder seams, double-needle hems, and clean side seams for long-lasting wear.",
    image: "/generated/services/t-shirts/custom-t-shirt-precision-stitching-double-needle-seams.png",
  },
  {
    title: "Custom Decoration",
    description:
      "Full support for screen print, DTG, embroidery, heat transfer, and custom label/neck tag options.",
    image: "/generated/services/t-shirts/custom-t-shirt-printing-embroidery-decoration-craft.png",
  },
  {
    title: "Strict Quality Control",
    description:
      "We check materials, measurements, stitching, decoration, and packaging against the approved sample and agreed product specifications.",
    image: "/generated/services/t-shirts/custom-t-shirt-quality-inspection-qc-measurement.png",
  },
  {
    title: "Flexible Customization",
    description:
      "Fully customizable fits (slim/regular/relaxed), sizes (XS–4XL), and wash-resistant custom details.",
    image: "/generated/services/t-shirts/custom-t-shirt-flexible-customization-fits-sizes-colors.png",
  },
];

export default function TshirtFeatures() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.firstElementChild?.clientWidth ?? 300;
    const gap = 24;
    const distance = cardWidth + gap;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-slate-50 py-20 lg:py-28" data-vedit-features-root="true">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Craftsmanship &amp; Advantages
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every detail matters — from the first thread to the final stitch.
              Explore our core capabilities that set us apart.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <QuoteButton
              title="Get a Quote"
              productCategory="T-shirts"
              className="rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Get a quote
            </QuoteButton>

            {/* Arrow buttons */}
            <button
              type="button"
              data-vedit-features-scroll="left"
              onClick={() => scroll("left")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-amber-400 hover:text-amber-600"
              aria-label="Scroll left"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              type="button"
              data-vedit-features-scroll="right"
              onClick={() => scroll("right")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-amber-400 hover:text-amber-600"
              aria-label="Scroll right"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable card row */}
        <div
          ref={scrollRef}
          data-vedit-features-scroller="true"
          className="mt-12 flex gap-6 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="group w-[260px] shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:w-[280px]"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-slate-200">
                <img
                  src={resolveImageSrc(f.image)}
                  alt={f.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              {/* Text */}
              <div className="p-5">
                <h3 className="text-base font-bold text-slate-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
