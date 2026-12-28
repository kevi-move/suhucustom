import { buildPageMetadata } from "@/lib/seoDefaults";

export const metadata = buildPageMetadata("/company/case-studies");

export default function CaseStudies() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-slate-900">Custom Project Planning</h1>
      <p className="mt-4 text-lg text-slate-600">
        Explore development considerations for custom products across industries.
      </p>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900">Fitness Brand Launch</h3>
          <p className="mt-2 text-slate-600">Discuss fabric, fit, branding, sampling, and a production schedule for your activewear project.</p>
        </div>
        <div className="rounded-lg border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900">Corporate Uniform Program</h3>
          <p className="mt-2 text-slate-600">Plan fabric, sizing, pockets, branding, and delivery requirements for your team uniforms.</p>
        </div>
      </div>
    </div>
  );
}
