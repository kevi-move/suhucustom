"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  { question: "What Is the MOQ for Custom Hats?", answer: "SuhuCustom's minimum order quantity for custom hats starts at 10 pieces. This gives brands and businesses the option to start with a smaller order before moving into larger production runs.\n\nThe final order arrangement depends on the hat style, materials, and customization requirements. If you need multiple styles or colors, list the quantities separately when requesting a quote." },
  { question: "How Long Does It Take to Make Custom Hats?", answer: "The production time depends on the order quantity and design complexity. As a general reference:\n\n• Sample development: A straightforward sample can be completed in approximately 1 day.\n\n• Small-batch production: Around 7–15 days.\n\n• Larger production orders: 15 days or longer, depending on the project.\n\nMore complex designs or special material requirements may take additional time. SuhuCustom coordinates the process from requirement review and sampling through production, helping you keep track of each stage." },
  { question: "Can I Get a Sample Before Placing a Bulk Order?", answer: "Yes. SuhuCustom supports sample development before bulk production. A sample allows you to check the hat's shape, fit, fabric, construction, and logo details before confirming a larger order.\n\nA straightforward sample can be completed in approximately 1 day, while more complicated designs may take longer.\n\nSample fees are confirmed according to the design and development requirements." },
  { question: "What Materials Can You Use for Custom Hats?", answer: "We can work with a wide range of hat materials and will look for suitable fabrics based on your design and product requirements.\n\nIf you have a specific fabric in mind, you can send us its name, composition, reference photo, or a physical sample. If you have not selected a material yet, we can help look for suitable options and check their availability and processing requirements." },
  { question: "What Types of Hats Can SuhuCustom Manufacture?", answer: "SuhuCustom can work on different hat styles, including:\n\n• Baseball caps\n\n• Knitted beanies\n\n• Bucket hats\n\n• Trucker hats\n\n• Snapback caps\n\n• Other custom hat designs\n\nWe also accept requirements for men's, women's, adult, and children's hats. Share your reference design and intended size range so the product specifications can be reviewed." },
  { question: "Can You Make Hats From My Own Design or Reference Photo?", answer: "Yes. You can start with a tech pack, sketch, reference photo, existing hat sample, or even an initial product idea.\n\nOur team will review the design and help work through the product requirements, including materials, dimensions, construction, and branding details. You do not need to have every specification finalized before starting the discussion." },
  { question: "How Much Does Custom Hat Manufacturing Cost?", answer: "The cost of a custom hat depends on several factors:\n\n• Hat style and construction\n\n• Material and fabric selection\n\n• Order quantity\n\n• Logo application and decorative details\n\n• Labels, accessories, and packaging\n\n• Sample development requirements\n\nFor an accurate quotation, send us your hat design, estimated quantity, and customization details. We will review the requirements and prepare a quote based on your project." },
  { question: "Can I Customize the Logo, Labels, and Packaging?", answer: "Yes. You can discuss your branding requirements with SuhuCustom, including logo placement, brand labels, tags, and packaging.\n\nWhen submitting your inquiry, include your logo artwork, preferred placement, dimensions, and any reference images. This helps us understand how you want the finished hats to look." },
  { question: "Do You Offer OEM and Private Label Hat Manufacturing?", answer: "Yes. SuhuCustom supports OEM and private label hat projects. You can provide an existing design or start with a product concept that needs further development.\n\nWe coordinate the project from initial requirements and material selection through sampling and bulk production, with communication throughout the process." },
] as const;

function FaqItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: (typeof FAQS)[number];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white sm:px-6 sm:py-5"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-slate-900">{faq.question}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-amber-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-3 px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:pb-6 sm:text-base">
            {faq.answer.split("\n\n").map((paragraph) => (
              <p key={`${index}-${paragraph.slice(0, 48)}`}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HatFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const leftFaqs = FAQS.slice(0, 5);
  const rightFaqs = FAQS.slice(5, 10);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Frequently Asked Questions About Custom Hat Manufacturing
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
            {leftFaqs.map((faq, index) => (
              <FaqItem
                key={faq.question}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
            {rightFaqs.map((faq, index) => {
              const globalIndex = index + 5;
              return (
                <FaqItem
                  key={faq.question}
                  faq={faq}
                  index={globalIndex}
                  isOpen={openIndex === globalIndex}
                  onToggle={() =>
                    setOpenIndex(openIndex === globalIndex ? null : globalIndex)
                  }
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
