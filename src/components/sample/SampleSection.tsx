import { SampleChips } from "./SampleChips";
import { SampleForm } from "./SampleForm";

export function SampleSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <section id="sample" className="bg-neutral-50 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-widest text-ink/60">Free sample pack</p>
          <Heading className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Feel the difference.</Heading>
          <p className="mt-4 text-ink/70">
            Put your own pack together. It is free, shipping included, so there is nothing standing between you and a first test.
          </p>
          <div className="mt-8">
            <SampleChips />
          </div>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/10 sm:p-8">
          <SampleForm />
        </div>
      </div>
    </section>
  );
}
