"use client";
import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";
import { ABOUT_REFRESH, ABOUT_US_PLACEHOLDER } from "@/lib/aboutUsDefaults";
import { useLocale } from "@/contexts/LocaleContext";

export default function AboutHero() {
  const { localizePath } = useLocale();
  return (
    <section className="relative isolate overflow-hidden bg-slate-900 text-white">
      <div className="absolute inset-0">
        <EditableImage path="hero.heroImage" src={ABOUT_US_PLACEHOLDER} alt="SuhuCustom founders and garment manufacturing" className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-slate-950/60" />
      </div>
      <div className="pointer-events-none relative mx-auto flex min-h-[380px] max-w-6xl flex-col items-center justify-center px-5 pb-20 pt-10 text-center lg:min-h-[400px]">
        <nav aria-label="Breadcrumb" className="pointer-events-auto mb-6 flex items-center gap-3 text-sm text-white/80">
          <Link href={localizePath("/")} className="hover:text-amber-300">Home</Link><span aria-hidden="true">/</span><span aria-current="page">About Us</span>
        </nav>
        <h1 className="pointer-events-auto max-w-4xl text-[clamp(1.25rem,5.8vw,1.875rem)] font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          <span className="block"><EditableText path="refresh.headlineLine1" value={ABOUT_REFRESH.headlineLine1} /></span>
          <span className="mt-1 block"><EditableText path="refresh.headlineLine2" value={ABOUT_REFRESH.headlineLine2} /></span>
        </h1>
        <p className="pointer-events-auto mt-6 max-w-3xl text-base leading-7 text-slate-100"><EditableText path="refresh.mission" value={ABOUT_REFRESH.mission} /></p>
      </div>
    </section>
  );
}
