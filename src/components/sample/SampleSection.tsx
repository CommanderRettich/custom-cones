import { SampleChips } from "./SampleChips";
import { SampleForm } from "./SampleForm";

export function SampleSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <section id="sample" className="scroll-mt-24 bg-brand px-6 py-[88px] text-ink">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-12">
        <div className="min-w-0 flex-[1_1_440px]">
          <p className="text-sm font-bold uppercase tracking-[2px]">Start here</p>
          <Heading className="mt-2 font-display text-[36px] font-extrabold leading-tight tracking-tight sm:text-5xl">
            Feel the difference.
          </Heading>
          <p className="mt-3 mb-7 text-lg leading-relaxed">
            Put together your own sample pack. Free, shipping included, sent within 2 business days.
          </p>
          <SampleChips />
        </div>
        <div className="min-w-0 flex-[1_1_400px] rounded-3xl bg-white p-6 sm:p-8">
          <SampleForm />
        </div>
      </div>
    </section>
  );
}
