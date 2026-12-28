import { Handshake, PackageOpen, Ruler, ShieldCheck } from "lucide-react";
import { EditableText } from "@/components/cms";

const CORE_VALUES = {
  title: "Our Core Values",
  subtitle:
    "These are the principles behind how we work, from the first conversation about your design to the day your products arrive.",
  items: [
    {
      title: "Honest From Day One",
      body: "You deserve to know what is possible before spending money on a sample. If a fabric is unsuitable, a design is difficult to reproduce, or your budget doesn't match your expectations, we'll tell you. We'd rather have an honest conversation now than disappoint you later.",
    },
    {
      title: "Small Orders Matter",
      body: "Not every brand starts with a thousand pieces. Some start with thirty. We understand that. Your order size shouldn't determine how seriously your project is taken. Whether you're testing your first collection or expanding an established product line, we give your project the attention it deserves.",
    },
    {
      title: "Details Make the Difference",
      body: "The weight of a fabric. The shape of a collar. The placement of a label. The way a garment fits after washing. Small decisions can change the entire product. We pay attention to these details because your customers will notice them, even if they never know who made their clothes.",
    },
    {
      title: "Responsibility Beyond Production",
      body: "Our responsibility doesn't end when the last stitch is sewn. If something goes wrong, we work with you to find a solution. We don't disappear after payment or leave you to deal with production problems alone. We want to manufacture your next collection, not just your current one.",
    },
  ],
};

const ICONS = [ShieldCheck, PackageOpen, Ruler, Handshake];

export default function AboutCoreValues() {
  return (
    <section className="bg-slate-900 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">Values</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <EditableText path="coreValues.title" value={CORE_VALUES.title} />
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            <EditableText path="coreValues.subtitle" value={CORE_VALUES.subtitle} />
          </p>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.items.map((item, index) => {
            const Icon = ICONS[index];
            return (
              <div key={item.title}>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  <EditableText path={`coreValues.items[${index}].title`} value={item.title} />
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  <EditableText path={`coreValues.items[${index}].body`} value={item.body} />
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
