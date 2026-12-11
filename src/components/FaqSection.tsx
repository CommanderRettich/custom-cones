import type { Faq } from "@/data/faq";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";

export function FaqSection({ faqs, title = "Questions", id = "faq" }: { faqs: Faq[]; title?: string; id?: string }) {
  return (
    <section id={id} className="scroll-mt-24 bg-white px-6 py-[88px]">
      <JsonLd data={faqSchema(faqs)} />
      <div className="mx-auto max-w-[860px]">
        <h2 className="font-display text-[32px] font-extrabold leading-tight tracking-tight sm:text-[42px]">{title}</h2>
        <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-bold">
                {faq.question}
                <span aria-hidden className="text-xl transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
