"use client";
import { resolveImageSrc } from "@/lib/imageFallback";

import { EditableImage, EditableText } from "@/components/cms";
import { ABOUT_US_PLACEHOLDER, ABOUT_REFRESH } from "@/lib/aboutUsDefaults";


export default function AboutStory() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              <EditableText path="refresh.storyTitle" value={ABOUT_REFRESH.storyTitle} />
            </h2>
            <div className="mt-7 space-y-5 text-base leading-8 text-slate-600 [&_input]:text-white">
              {ABOUT_REFRESH.story.map((paragraph, index) => (
                <p key={index} className={index === 0 || index === ABOUT_REFRESH.story.length - 1 ? "font-semibold text-slate-900" : undefined}>
                  <EditableText path={`refresh.story[${index}]`} value={paragraph} />
                </p>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-slate-100 shadow-xl ring-1 ring-slate-200/80 sm:aspect-[5/6]">
              <EditableImage
                path="story.image"
                src={resolveImageSrc(ABOUT_US_PLACEHOLDER)}
                alt="SuhuCustom founders in Dongguan garment district"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
