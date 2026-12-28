"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Factory,
  Layers,
  ShieldCheck,
  Handshake,
} from "lucide-react";
import { EditableImage, EditableText } from "@/components/cms";
import { useCMS } from "@/contexts/CMSContext";

const SLIDES = [
  {
    path: "factoryIntro.image",
    src: "/generated/home/factory-intro.png",
    alt: "Suhu Custom garment factory floor",
  },
  {
    path: "factoryIntro.image2",
    src: "/generated/about-us/suhucustom-small-garment-production-process-quality-inspection.png",
    alt: "Garment production and quality inspection",
  },
  {
    path: "factoryIntro.image3",
    src: "/generated/about-us/suhucustom-two-sisters-garment-factory-story-dongguan.png",
    alt: "Suhu Custom factory team in Dongguan",
  },
  {
    path: "factoryIntro.image4",
    src: "/images/blog/10-best-china-clothing-factory-options/china-clothing-factory-custom-apparel-hero.png",
    alt: "Custom apparel manufacturing floor",
  },
  {
    path: "factoryIntro.image5",
    src: "/images/blog/10-best-china-clothing-factory-options/china-clothing-factory-quality-control-workflow.png",
    alt: "Factory quality control workflow",
  },
  {
    path: "factoryIntro.image6",
    src: "/images/blog/10-best-china-clothing-factory-options/china-clothing-factory-supplier-options-comparison.png",
    alt: "Apparel factory production lines",
  },
  {
    path: "factoryIntro.image7",
    src: "/images/blog/10-best-china-clothing-factory-options/custom-apparel-logo-methods-embroidery-printing-heat-transfer.png",
    alt: "Custom branding and finishing",
  },
] as const;

const STATS = [
  {
    label: "stat1Label",
    value: "stat1Value",
    detail: "stat1Detail",
    labelDefault: "Our Own Factory",
    valueDefault: "100 m²",
    detailDefault: "In-house garment production, backed by an established supplier network.",
    Icon: Factory,
  },
  {
    label: "stat2Label",
    value: "stat2Value",
    detail: "stat2Detail",
    labelDefault: "Minimum Order",
    valueDefault: "MOQ from 30 pcs",
    detailDefault: "Start from 30 pieces; style, color, and unit details are confirmed in your quote.",
    Icon: Layers,
  },
  {
    label: "stat3Label",
    value: "stat3Value",
    detail: "stat3Detail",
    labelDefault: "Quality Control",
    valueDefault: "Checks Against Approved Samples",
    detailDefault: "Materials, measurements, stitching, decoration, and packaging checked to agreed requirements.",
    Icon: ShieldCheck,
  },
  {
    label: "stat4Label",
    value: "stat4Value",
    detail: "stat4Detail",
    labelDefault: "Supply Chain Support",
    valueDefault: "OEM · ODM · Private Label",
    detailDefault: "Material sourcing and manufacturing coordination across industries.",
    Icon: Handshake,
  },
] as const;

const AUTO_MS = 4500;

export default function HomeFactoryIntro() {
  const { isEditMode } = useCMS();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const update = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setPerView(4);
      else if (window.matchMedia("(min-width: 640px)").matches) setPerView(2);
      else setPerView(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, SLIDES.length - perView);

  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, maxIndex]);

  const go = (next: number) => {
    if (next < 0) setIndex(maxIndex);
    else if (next > maxIndex) setIndex(0);
    else setIndex(next);
  };

  return (
    <section className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
              <EditableText path="factoryIntro.eyebrow" value="About Our Factory" />
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              <EditableText
                path="factoryIntro.title"
                value="Apparel factory built for brands that care about quality, lead time and communication."
              />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <EditableText
                path="factoryIntro.body"
                value="Based in China, Suhu Custom focuses on export‑oriented garment manufacturing for Europe and North America. We speak the same language as your buying team – clear specs, transparent costs and predictable timelines."
              />
            </p>

            {isEditMode && (
              <div className="mt-4 space-y-2 rounded-xl border border-dashed border-amber-500/40 bg-slate-900/60 p-3 text-xs text-slate-300">
                <p className="font-semibold text-amber-400">Overlay fields (edit only)</p>
                <p>
                  <EditableText
                    path="factoryIntro.overlayTitle"
                    value="Your Reliable Apparel Manufacturing Partner"
                  />
                </p>
                <p>
                  <EditableText
                    path="factoryIntro.overlaySubtitle"
                    value="In‑house sampling, cutting, sewing & QC for stable quality."
                  />
                </p>
              </div>
            )}

            <dl className="mt-6 grid gap-2 sm:grid-cols-2">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2.5"
                >
                  <stat.Icon className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden />
                  <div className="min-w-0">
                    <dd className="text-sm font-semibold leading-snug text-white">
                      <EditableText path={`factoryIntro.${stat.value}`} value={stat.valueDefault} />
                    </dd>
                    {isEditMode && (
                      <>
                        <dt className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                          <EditableText
                            path={`factoryIntro.${stat.label}`}
                            value={stat.labelDefault}
                          />
                        </dt>
                        <p className="mt-0.5 text-[10px] leading-relaxed text-slate-500">
                          <EditableText
                            path={`factoryIntro.${stat.detail}`}
                            value={stat.detailDefault}
                          />
                        </p>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <Link
                href="/about-us/"
                className="inline-flex items-center rounded-full bg-amber-500 px-6 py-2.5 text-sm font-medium text-slate-950 shadow-sm transition hover:bg-amber-400"
              >
                <EditableText path="factoryIntro.ctaText" value="Learn More About Our Factory" />
              </Link>
            </div>
          </div>

          <div className="relative aspect-[2/1] overflow-hidden bg-slate-950 sm:aspect-[16/10]">
            <EditableImage
              path="factoryIntro.mapImage"
              src="/brand/factory-world-map.svg"
              alt="Global manufacturing and shipping network map"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div
        className="relative px-3 pb-10 pt-2 sm:px-4 sm:pb-12 sm:pt-3 lg:px-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${(index * 100) / perView}%)` }}
          >
            {SLIDES.map((slide) => (
              <div
                key={slide.path}
                className="shrink-0 grow-0 px-1.5 sm:px-2"
                style={{ flexBasis: `${100 / perView}%`, width: `${100 / perView}%` }}
              >
                <div className="relative mx-auto aspect-[16/10] w-[82%] overflow-hidden bg-slate-900 sm:w-[86%] lg:w-[88%]">
                  <EditableImage
                    path={slide.path}
                    src={slide.src}
                    alt={slide.alt}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label="Previous factory photo"
          onClick={() => go(index - 1)}
          className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-amber-500 hover:text-slate-950"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next factory photo"
          onClick={() => go(index + 1)}
          className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-amber-500 hover:text-slate-950"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="mt-5 flex justify-center gap-1.5">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.path}
              type="button"
              aria-label={`Show factory photo ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(Math.min(i, maxIndex))}
              className={`h-2 rounded-full transition ${
                i === index ? "w-5 bg-amber-500" : "w-2 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
