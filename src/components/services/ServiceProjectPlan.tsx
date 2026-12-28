import CaseStudyImage from "@/components/services/CaseStudyImage";
import { MANUFACTURING_COPY } from "@/lib/manufacturingCopy";

/** A development guide, not an unverified customer case or testimonial. */
export default function ServiceProjectPlan({
  product,
  details,
}: {
  product: string;
  details: string;
}) {
  return (
    <div className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
            Product Development
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Plan Your Custom {product}
          </h2>
        </div>
        <div className="mt-16 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white shadow-sm">
          <div className="grid items-stretch lg:grid-cols-5">
            <CaseStudyImage alt={`${product} development illustration`} />
            <div className="p-8 lg:col-span-3 lg:p-12">
              <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                {MANUFACTURING_COPY.moq}
              </span>
              <div className="mt-6 space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-900">Define the Product</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{details}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Review a Paid Sample</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {MANUFACTURING_COPY.samplingDetail} Review the materials, dimensions,
                    construction, and branding before approving bulk production.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Confirm Production and Delivery</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {MANUFACTURING_COPY.delivery}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
