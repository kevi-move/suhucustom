"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EditableImage, EditableText } from "@/components/cms";
import { useCMS } from "@/contexts/CMSContext";

type Review = { image: string; quote: string; author: string };

const DEFAULT_REVIEWS: Review[] = [
  {
    image:
      "/generated/homepage-seo-images/customer-review-germany-custom-apparel-quality-delivery.png",
    quote: "Great quality, fast delivery! Will order again.",
    author: "Brand X, Germany",
  },
  {
    image:
      "/generated/homepage-seo-images/customer-review-usa-western-sizing-apparel-samples.png",
    quote: "Communication was smooth and they understood Western sizing very well.",
    author: "Retailer Y, USA",
  },
  {
    image:
      "/generated/homepage-seo-images/customer-review-uk-private-label-hoodie-tech-pack.png",
    quote: "Our private label hoodies turned out exactly like our tech packs.",
    author: "Streetwear Label, UK",
  },
  {
    image:
      "/generated/homepage-seo-images/customer-review-canada-seasonal-activewear-drops.png",
    quote: "Reliable partner for our seasonal activewear drops.",
    author: "E‑commerce Brand, Canada",
  },
  {
    image:
      "/generated/homepage-seo-images/customer-review-france-boutique-apparel-moq-pricing.png",
    quote: "MOQ and pricing work perfectly for our growing brand.",
    author: "Boutique Chain, France",
  },
  {
    image:
      "/generated/homepage-seo-images/customer-review-australia-sports-club-bulk-sample-match.png",
    quote: "Samples arrived quickly and bulk matched the approved sample.",
    author: "Sports Club, Australia",
  },
];

export default function HomeTrustSection() {
  const { getDisplayValue } = useCMS();
  const reviews = getDisplayValue<Review[]>("trust.reviews", DEFAULT_REVIEWS);
  const [index, setIndex] = useState(0);
  const count = reviews.length;

  useEffect(() => {
    if (index > count - 1) setIndex(Math.max(0, count - 1));
  }, [count, index]);

  const go = (next: number) => {
    if (count === 0) return;
    setIndex((next + count) % count);
  };

  const current = reviews[index] ?? DEFAULT_REVIEWS[0];
  const defaults = DEFAULT_REVIEWS[index] ?? DEFAULT_REVIEWS[0];

  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-500">
            <EditableText path="trust.eyebrow" value="Social Proof" />
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            <EditableText path="trust.title" value="Trusted by global brands & customers" />
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            <EditableText
              path="trust.subtitle"
              value="Real feedback and real partnerships from Europe, North America and beyond. Our clients rely on us for consistent quality, honest communication and on‑time delivery."
            />
          </p>
        </div>

        <div className="relative mt-12 sm:mt-14">
          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous review"
                onClick={() => go(index - 1)}
                className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900 text-white shadow-md transition hover:bg-amber-500 hover:text-slate-950 sm:-translate-x-3 lg:-translate-x-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={() => go(index + 1)}
                className="absolute right-0 top-1/2 z-10 flex h-11 w-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900 text-white shadow-md transition hover:bg-amber-500 hover:text-slate-950 sm:translate-x-3 lg:translate-x-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="mx-auto grid max-w-5xl items-center gap-8 px-2 sm:gap-10 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-10">
            <div className="order-2 lg:order-1">
              <h3 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                <EditableText
                  path={`trust.reviews[${index}].author`}
                  value={defaults?.author ?? current.author}
                />
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                “
                <EditableText
                  path={`trust.reviews[${index}].quote`}
                  value={defaults?.quote ?? current.quote}
                />
                ”
              </p>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 sm:aspect-[5/4]">
                <EditableImage
                  path={`trust.reviews[${index}].image`}
                  src={defaults?.image ?? current.image}
                  alt={current.author}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {count > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show review ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition ${
                    i === index ? "w-5 bg-amber-500" : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
