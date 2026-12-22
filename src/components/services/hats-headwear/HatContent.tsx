"use client";

import { useState } from "react";
import HatImage from "./HatImage";
import { Check, ChevronDown, Factory, MessageCircle, Ruler, PackageCheck, Target, Scissors, Tags, ClipboardCheck, FileText, Lightbulb, Shirt } from "lucide-react";
import { QuoteButton } from "@/components/contact/QuoteButton";

const styles = [
  ["Baseball Caps", "A popular choice for streetwear brands, sports collections, promotional merchandise, and everyday apparel. Customize the crown shape, brim, fabric, closure, and logo details to match your design."],
  ["Knitted Beanies", "Suitable for winter collections, casual wear, and branded merchandise. Discuss knitted structures, yarn options, colors, fit, and branding details for your beanie designs."],
  ["Bucket Hats", "Often used for lifestyle collections, outdoor activities, festivals, and summer merchandise. Customize the brim shape, crown, fabric, lining, and decorative details according to your requirements."],
  ["Trucker Hats", "Mesh back panels and a structured front make trucker hats a popular choice for casual and promotional collections. Customize the colors, closure, and logo placement to match your brand."],
  ["Snapback Caps", "Need a different cap shape or closure? We can review your reference and discuss the construction details needed for your design."],
  ["Other Hat Styles", "You can also share other hat styles that are not listed above. The available production approach will depend on the design and manufacturing requirements."],
];

const options = [
  ["Materials & Fabrics", "The right material depends on the hat style, intended use, appearance, and budget. Share your preferred fabric or product reference with us, and we can discuss suitable options based on the requirements of your project."],
  ["Shape & Construction", "The crown height, panel structure, brim shape, and overall silhouette give each hat its distinctive look. You can provide a reference sample, sketch, or measurements to help define the construction."],
  ["Fit & Sizing", "Discuss the intended wearer and fit before sampling. Adult and children's hat designs may require different sizing and construction considerations."],
  ["Colors & Design Details", "Specify your preferred colors, contrast details, stitching appearance, closures, and other design elements. Color references or physical samples can help clarify your expectations."],
  ["Labels & Packaging", "For private label orders, discuss brand labels, hangtags, care labels, and packaging requirements as part of the product specification."],
];

const branding = [
  ["Logo placement", "Common areas include the front panels, side panels, back panels, and other positions that suit the hat's construction."],
  ["Embroidery & Decoration", "Embroidery and other decorative treatments can give a hat a distinct branded look. The suitable method depends on the material, artwork, design size, and required finish."],
  ["Labels & Patches", "Woven labels, printed labels, patches, and other brand details can be considered as part of your overall design, subject to the selected product and available production methods."],
  ["Artwork Approval", "Before sampling, we recommend confirming the artwork, dimensions, placement, colors, and finishing requirements."],
];

const models = [
  ["OEM Manufacturing", "Already have a design, tech pack, or sample? Share your specifications and reference materials with us. We can review the construction, materials, dimensions, branding, and other requirements before preparing a quotation."],
  ["ODM Development", "Have an idea but not a complete specification? Start with a sketch, reference image, or product description. Our team can discuss the product details with you and help clarify the requirements for development and sampling."],
  ["Private Label", "Building your own hat collection? Discuss your logo, labels, tags, colors, and packaging requirements with SuhuCustom. We can help bring these branding details together as part of your custom order."],
];

const steps = [
  ["Share Your Requirements", "Send your design, reference images, estimated quantity, target price, and any important product details."],
  ["Product Review", "We discuss the hat style, materials, dimensions, branding, and other customization requirements. If anything is unclear, we work through the details before quoting."],
  ["Quotation", "Once the product requirements are clear, we prepare a quotation based on the agreed specifications and order quantity."],
  ["Sampling", "Where sampling is required, we arrange sample development for you to review the shape, fit, materials, construction, and branding details."],
  ["Production Approval", "After the sample and production specifications are approved, the order can move forward according to the confirmed arrangement."],
  ["Quality Review", "We follow up on the production arrangements and review the agreed quality requirements before the products are prepared for delivery."],
  ["Packaging & Delivery", "Packaging and shipping arrangements are confirmed according to your order requirements and destination."],
];

const benefits = [
  [Factory, "Manufacturing Experience", "SuhuCustom builds on hands-on experience in clothing manufacturing, supported by production resources and supplier relationships in Dongguan, China. Our background helps us understand the practical details involved in developing and producing custom textile products."],
  [Ruler, "Flexible Product Development", "You do not need to have every specification ready before contacting us. Start with a design, reference image, or product idea. We can discuss the details, review customization options, and help clarify the requirements for sampling and production."],
  [MessageCircle, "Direct Communication", "We believe custom orders work better when product details are discussed clearly. You can communicate your requirements directly with our team, ask questions, review options, and follow up on the next steps throughout the project."],
  [PackageCheck, "End-to-End Custom Production", "From fabric and construction to labels, branding and packaging, we manage the full lifecycle of your order. This is far more than a blank hat with a logo — it’s a complete, ready-to-sell product."],
] as const;

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const heading = "text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl";
const body = "text-base leading-7 text-slate-600";
const image = (index: number) => `/services/hats/hat-${index}.jpg`;

export default function HatContent() {
  const [open, setOpen] = useState<number | null>(null);
  return <>
    <section className="bg-white py-20 lg:py-24">
      <div className={section}>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className={heading}>Custom Hat Styles We Make</h2>
          <p className={`mt-5 ${body}`}>Different brands need different hat styles. Some are designed for everyday wear, while others are made for outdoor use, sports, events, or merchandise collections. We can help you develop a range of custom hats and caps based on your design, target market, and order requirements.</p>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {styles.map(([title, description], index) => <article key={title}>
            <HatImage src={image(index === 5 ? 7 : index+1)} alt={title} className="aspect-square w-full rounded-lg object-contain bg-[#e9e4df]"/>
            <h3 className="mt-5 text-xl font-semibold text-slate-900">{title}</h3>
            <p className={`mt-3 ${body}`}>{description}</p>
            <QuoteButton title="Request a Quote" productCategory="Hats & Headwear" className="mt-4 inline-flex rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-amber-400">Request a Quote</QuoteButton>
          </article>)}

        </div>
      </div>
    </section>
    <section className="bg-slate-50 py-20 lg:py-24">
      <div className={`${section} grid items-start gap-10 lg:grid-cols-2`}>
        <div className="relative lg:sticky lg:top-28">
          <HatImage src={image(open === null ? 6 : open+1)} alt={open === null ? "Hat manufacturing details" : options[open][0]} className="aspect-[4/3] w-full rounded-lg object-cover bg-slate-200"/>
          <div className="absolute inset-5 rounded border border-white/70 pointer-events-none"/>
          <div className="absolute left-10 top-10 space-y-2">{["Material selection","Custom construction","Brand finishing"].map(label=><div key={label} className="flex w-fit items-center gap-3 bg-white px-4 py-3 text-sm font-medium shadow-sm"><Check className="h-4 w-4 text-amber-600"/>{label}</div>)}</div>
        </div>
        <div>
          <h2 className={heading}>Customize Your Hats Around Your Brand</h2>
          <p className={`mt-5 ${body}`}>A custom hat is more than a logo on a blank cap. The shape, fabric, fit, construction, and finishing details all affect how the finished product looks and feels.</p>
          <p className={`mt-3 ${body}`}>SuhuCustom helps you review these details before sampling, so the final specifications are clear before bulk production.</p>
          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {options.map(([title, description], index)=><div key={title}>
              <button type="button" onClick={()=>setOpen(open === index ? null : index)} aria-expanded={open===index} className="flex w-full items-center justify-between gap-4 py-4 text-left text-lg font-semibold text-slate-900">{title}<ChevronDown className={`h-5 w-5 text-amber-600 transition ${open===index?"rotate-180":""}`}/></button>
              {open===index && <p className={`pb-6 ${body}`}>{description}</p>}
            </div>)}
          </div>
        </div>
      </div>
    </section>
    <section className="bg-white py-20 lg:py-24">
      <div className={section}>
        <div className="max-w-4xl">
          <h2 className={heading}>Custom Hat Logo &amp; Branding</h2>
          <p className={`mt-5 ${body}`}>Your logo is one of the most recognizable parts of a branded hat. Its size, position, and application method should work with the hat's structure and overall design. When discussing your order with SuhuCustom, share your logo artwork and preferred placement. We can review the design and discuss suitable branding options based on the hat style.</p>
        </div>
        <div className="mt-10 grid overflow-hidden rounded-2xl border border-slate-200 lg:grid-cols-[0.85fr_1.15fr]">
          <HatImage src={image(6)} alt="Embroidery machine applying branding to a custom hat" className="h-full max-h-[560px] min-h-64 w-full object-cover"/>
          <div className="grid bg-slate-50 sm:grid-cols-2">
            {branding.map(([title, description], index)=>{
              const Icon = [Target, Scissors, Tags, ClipboardCheck][index];
              return <article key={title} className="border-b border-slate-200 p-7 last:border-b-0 sm:border-r sm:[&:nth-child(even)]:border-r-0 sm:[&:nth-child(3)]:border-b-0">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-amber-100 text-amber-700"><Icon className="h-5 w-5"/></span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
              </article>;
            })}
          </div>
        </div>
      </div>
    </section>
    <section className="bg-slate-900 py-20 text-white lg:py-24">
      <div className={section}>
        <div className="mx-auto max-w-4xl text-center"><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">OEM, ODM &amp; Private Label Hat Manufacturing</h2><p className="mt-5 text-base leading-7 text-slate-300">Whether you already have a finished design or are still working out the details, SuhuCustom can discuss a suitable way to develop your hat order.</p></div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">{models.map(([title, description],index)=>{
          const Icon = [FileText, Lightbulb, Shirt][index];
          return <article key={title} className="flex flex-col rounded-xl border border-slate-700 bg-slate-800/80 p-8">
            <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-400"><Icon className="h-6 w-6"/></span>
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="mt-4 flex-1 text-base leading-7 text-slate-300">{description}</p>
            <QuoteButton title="Discuss Your Project" productCategory="Hats & Headwear" className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/50 px-4 py-2 text-sm font-semibold text-amber-300 transition hover:bg-amber-400 hover:text-slate-900">Discuss Your Project <span aria-hidden>→</span></QuoteButton>
          </article>;
        })}</div>
      </div>
    </section>
    <section className="py-20 lg:py-28">
      <div className={section}>
        <div className="text-center"><p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-600">Our Process</p><h2 className={`mt-3 ${heading}`}>How We Handle Your Custom Hat Order</h2><p className={`mx-auto mt-5 max-w-3xl ${body}`}>A clear process makes custom product development easier to manage. Here is how we work through a typical hat order with you.</p></div>
        <ol className="mt-12 grid lg:grid-cols-7">{steps.map(([title, description], index)=><li key={title} className="relative pb-10 pl-12 last:pb-0 lg:px-3 lg:pb-0 lg:pt-16 lg:text-center">{index<steps.length-1&&<div aria-hidden className="absolute bottom-0 left-[15px] top-4 w-px bg-amber-200 lg:bottom-auto lg:left-1/2 lg:top-[15px] lg:h-px lg:w-full"/>}<span aria-hidden className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-amber-500 bg-white lg:left-1/2 lg:-translate-x-1/2"><span className="h-3 w-3 rounded-full bg-amber-500"/></span><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{description}</p></li>)}</ol>
      </div>
    </section>
    <section className="bg-slate-50 py-20 lg:py-24">
      <div className={`${section} grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]`}>
        <div><div className="mb-5 h-1 w-10 bg-amber-500"/><h2 className={heading}>Why Work with SuhuCustom?</h2><p className={`mt-5 ${body}`}>Choosing a custom hat manufacturer is not only about finding someone who can make a product. You also need a team that understands your requirements, communicates clearly, and helps you work through the details.</p><div className="mt-8 grid gap-7 sm:grid-cols-2">{benefits.map(([Icon,title,description])=><article key={title} className="flex gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-white text-amber-600"><Icon className="h-5 w-5"/></span><div><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p></div></article>)}</div></div>
        <HatImage src={image(6)} alt="Hat embroidery and manufacturing detail" className="aspect-[4/3] w-full rounded-lg object-cover bg-slate-200"/>
      </div>
    </section>
  </>;
}
