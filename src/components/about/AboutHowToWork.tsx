"use client";

import { EditableText } from "@/components/cms";

const STEPS = [
  {
    num: "01",
    titlePath: "howToWork.step1Title",
    title: "Tell Us What You Need",
    bodyPath: "howToWork.step1Body",
    body: "Share your design, tech pack, reference image, specifications or simply your idea.",
  },
  {
    num: "02",
    titlePath: "howToWork.step2Title",
    title: "Product Review",
    bodyPath: "howToWork.step2Body",
    body: "We review the requirements, materials, construction and production details.",
  },
  {
    num: "03",
    titlePath: "howToWork.step3Title",
    title: "Sampling",
    bodyPath: "howToWork.step3Body",
    body: "A sample is developed for you to review and adjust.",
  },
  {
    num: "04",
    titlePath: "howToWork.step4Title",
    title: "Production",
    bodyPath: "howToWork.step4Body",
    body: "Once the sample is approved, we move into bulk production.",
  },
  {
    num: "05",
    titlePath: "howToWork.step5Title",
    title: "QC & Delivery",
    bodyPath: "howToWork.step5Body",
    body: "Products are checked before shipment and prepared for delivery.",
  },
] as const;

export default function AboutHowToWork() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-600">
            <EditableText path="howToWork.eyebrow" value="Our Process" />
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            <EditableText path="howToWork.title" value="How to Work With Us" />
          </h2>
        </div>

        <ol className="mt-12 grid lg:grid-cols-5">
          {STEPS.map((step, index) => (
            <li key={step.num} className="relative pb-10 pl-12 last:pb-0 lg:px-4 lg:pb-0 lg:pt-16 lg:text-center">
              {index < STEPS.length - 1 && <div aria-hidden="true" className="absolute bottom-0 left-[15px] top-4 w-px bg-amber-200 lg:bottom-auto lg:left-1/2 lg:top-[15px] lg:h-px lg:w-full" />}
              <span aria-hidden="true" className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-amber-500 bg-white lg:left-1/2 lg:-translate-x-1/2"><span className="h-3 w-3 rounded-full bg-amber-500" /></span>
              <h3 className="text-base font-bold text-slate-900 [&_input]:text-white"><EditableText path={step.titlePath} value={step.title} /></h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 [&_input]:text-white"><EditableText path={step.bodyPath} value={step.body} /></p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
