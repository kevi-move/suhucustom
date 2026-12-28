"use client";
import { resolveImageSrc } from "@/lib/imageFallback";

import { useRef } from "react";
import Link from "next/link";

const features = [
  {
    title: "Premium Cotton Sourcing",
    description:
      "Long-staple Egyptian cotton, Xinjiang cotton, and organic cotton for ultra-soft, highly absorbent towels.",
    image: "/generated/services/towels/custom-towel-premium-cotton-sourcing-terry-swatches.png",
  },
  {
    title: "Advanced Weaving Technology",
    description:
      "Jacquard, dobby, and velour weaving techniques create rich textures, patterns, and plush pile surfaces.",
    image: "/generated/services/towels/custom-towel-advanced-weaving-technology-terry-loom.png",
  },
  {
    title: "Custom Jacquard Patterns",
    description:
      "Woven logos, borders, and designs form part of the towel fabric. Colorfastness and care requirements are confirmed for the selected yarn and finish.",
    image: "/generated/services/towels/custom-towel-jacquard-pattern-woven-border-samples.png",
  },
  {
    title: "Superior Absorbency",
    description:
      "High-density loop construction and combed yarn ensure maximum water absorption and quick drying.",
    image: "/generated/services/towels/custom-towel-absorbency-testing-terry-loop-texture.png",
  },
  {
    title: "Eco-Friendly Dyeing",
    description:
      "Reactive dyeing supports a range of colors. Material testing and any required certification are checked for the selected fabric and intended use.",
    image: "/generated/services/towels/custom-towel-eco-friendly-dyeing-colorfast-lab-dips.png",
  },
];

export default function TowelFeatures() {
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
    <div className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Craftsmanship &amp; Advantages
            </h2>
            <p className="mt-3 text-base text-slate-600">
              From the finest cotton to the final fold — every towel is woven
              for luxury and durability. Explore our capabilities.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/quality/"
              className="rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              See all services
            </Link>
            <button
              onClick={() => scroll("left")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-amber-400 hover:text-amber-600"
              aria-label="Scroll left"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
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

        <div
          ref={scrollRef}
          className="mt-12 flex gap-6 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="group w-[260px] shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:w-[280px]"
            >
              <div className="relative h-52 overflow-hidden bg-slate-200">
                <img
                  src={resolveImageSrc(f.image)}
                  alt={f.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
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
