"use client";
import { resolveImageSrc } from "@/lib/imageFallback";

import { useRef } from "react";
import Link from "next/link";

const features = [
  {
    title: "Premium Leather Sourcing",
    description:
      "Full-grain, top-grain, and genuine leather options are sourced through our supplier network. Origin and any required certification are confirmed for the selected material.",
    image: "/generated/services/leather-goods/custom-leather-goods-premium-leather-sourcing-swatches.png",
  },
  {
    title: "Expert Hand-Stitching",
    description:
      "Saddle-stitching and lock-stitch techniques by master artisans ensure durability and a luxurious finish.",
    image: "/generated/services/leather-goods/custom-leather-goods-expert-hand-stitching-wallet.png",
  },
  {
    title: "Custom Embossing & Branding",
    description:
      "Hot stamping, debossing, laser engraving, and foil printing for logos and personalized details.",
    image: "/generated/services/leather-goods/custom-leather-goods-embossing-branding-hot-stamping.png",
  },
  {
    title: "Premium Hardware Selection",
    description:
      "Brass, zinc alloy, and stainless steel zippers, buckles, and clasps with custom plating options.",
    image: "/generated/services/leather-goods/custom-leather-goods-premium-hardware-buckles-zippers-clasps.png",
  },
  {
    title: "Precision Edge Finishing",
    description:
      "Burnished, painted, or folded edges with consistent color and smoothness on every piece.",
    image: "/generated/services/leather-goods/custom-leather-goods-precision-edge-finishing-burnished-painted.png",
  },
];

export default function LeatherFeatures() {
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
              Every piece reflects decades of leather artistry — from raw hide
              to finished luxury. Explore our core capabilities.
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
