// Shared section markup for the React page and existing visual CMS snapshots.
export const JEANS_STYLES = [
  ["Straight-Leg Jeans", "A timeless silhouette with a balanced leg shape, suitable for classic and everyday denim collections."],
  ["Baggy Jeans", "Roomier proportions through the seat, thigh, and leg for relaxed streetwear and oversized looks."],
  ["Wide-Leg Jeans", "A wider leg profile with customized proportions and length to match your intended silhouette."],
  ["Slim & Skinny Jeans", "Closer-fitting styles developed around your preferred measurements and stretch requirements."],
  ["Tapered & Cargo Jeans", "Distinctive leg shapes, functional pockets, and utility-inspired details for more individual designs."],
  ["More Than Jeans", "Planning a wider denim collection? We can also discuss denim shorts, skirts, and jackets as related products."],
] as const;

export const JEANS_CUSTOMIZATION = [
  ["Custom Jeans Fit", "Develop the fit you have in mind, from relaxed baggy jeans to structured straight-leg styles. Customize the waist, rise, hip, thigh, inseam, and leg opening to achieve your preferred silhouette and proportions."],
  ["Custom Denim Wash", "Create your preferred denim appearance with different wash and finishing effects. Share reference photos or fabric samples to discuss vintage fading, stone-wash effects, whiskering, sanding, and distressed details. The achievable finish depends on the selected fabric and design."],
  ["Custom Jeans Construction", "Customize the details that define your jeans, including waistbands, belt loops, fly construction, pocket shapes, stitching, seams, and hem finishing. Buttons, rivets, zippers, patches, and other garment details can also be specified according to your design."],
] as const;

export const JEANS_FAQS = [
  ["Can I send my own design or tech pack to a jeans manufacturer?", "Yes. You can send your tech pack, sketches, measurements, reference photos, or an existing garment. We will review the information and discuss the specifications needed for sampling and production."],
  ["Can you manufacture baggy jeans and wide-leg jeans?", "Yes, these are among the styles we can discuss for custom development. Share your preferred fit, measurements, and reference images so the product requirements can be reviewed."],
  ["Can I customize the denim fabric and color?", "Yes. Fabric requirements can be discussed based on composition, weight, stretch, color, and texture. You can provide your own fabric specifications or ask us to discuss sourcing options."],
  ["Can you make jeans with vintage or distressed washes?", "Wash effects need to be assessed according to the reference, fabric, and available finishing processes. Send us your desired wash images so we can review the requirements before confirming feasibility."],
  ["Do you offer private label jeans manufacturing?", "Yes. Private label details can include brand labels, size labels, care labels, waist patches, hang tags, and packaging, depending on your design."],
  ["Can I order a sample before placing a bulk order?", "Yes. We offer affordable paid sampling so you can review the fit, fabric, construction, and finishing before confirming bulk production. Sample fees and timing are confirmed for your project."],
  ["What is the MOQ for custom jeans?", "Our MOQ for custom jeans starts at 30 pieces. Share your style, fabric, color, and size breakdown so we can confirm your order requirements."],
  ["How long does custom jeans production take?", "We offer fast turnaround. The schedule depends on sample development, material availability, design complexity, order quantity, and finishing requirements. We will confirm the estimated timeline after reviewing your specifications."],
] as const;

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const heading = "text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl";
const body = "text-base leading-7 text-slate-600";

function cardSection(id: string, title: string, intro: string, cards: readonly (readonly [string, string])[], quote: boolean) {
  return `<section data-jeans-section="${id}" class="${quote ? 'bg-white' : 'bg-slate-50'} py-20 lg:py-24"><div class="${section}"><div class="mx-auto max-w-4xl text-center"><h2 class="${heading}">${escape(title)}</h2><p class="mt-5 ${body}">${escape(intro)}</p></div><div class="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">${cards.map(([name, description]) => `<article${quote ? '' : ' class="overflow-hidden rounded-xl border border-slate-200 bg-white"'}><img src="/services/placeholder.svg" alt="${escape(name)}" class="aspect-square w-full ${quote ? 'rounded-lg object-contain bg-[#e9e4df]' : 'object-cover bg-slate-100'}" loading="lazy"/><div${quote ? '' : ' class="p-6"'}><h3 class="${quote ? 'mt-5 ' : ''}text-xl font-semibold text-slate-900">${escape(name)}</h3><p class="mt-3 ${body}">${escape(description)}</p>${quote ? '<a href="/contact-us/" class="mt-4 inline-flex rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-amber-400">Request a Quote</a>' : ''}</div></article>`).join('')}</div></div></section>`;
}

export const jeansStylesHtml = cardSection("styles", "Jeans We Manufacture", "Different brands have different ideas about how jeans should look and fit. We work with a range of denim styles, from everyday essentials to more distinctive fashion pieces. We can also discuss denim shorts and other denim products based on your design and production requirements.", JEANS_STYLES, true);
export const jeansCustomizationHtml = cardSection("customization", "Customize Your Jeans from Fit to Finish", "From the silhouette and denim wash to stitching, pockets, and hardware, customize the details of your jeans to match your design and brand requirements.", JEANS_CUSTOMIZATION, false);
export const jeansFaqHtml = `<section data-jeans-section="faq" class="bg-white py-20 lg:py-24"><div class="${section}"><h2 class="${heading} text-center">Frequently Asked Questions About Custom Jeans Manufacturing</h2><div class="mt-10 grid items-start gap-6 lg:grid-cols-2">${[JEANS_FAQS.slice(0,4), JEANS_FAQS.slice(4)].map(group => `<div class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">${group.map(([q,a]) => `<details class="group border-b border-slate-200 last:border-b-0"><summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-semibold text-slate-900 hover:bg-white sm:px-6 sm:py-5"><span>${escape(q)}</span><span aria-hidden="true" class="shrink-0 text-amber-500 group-open:rotate-180">⌄</span></summary><p class="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-base">${escape(a)}</p></details>`).join('')}</div>`).join('')}</div></div></section>`;
