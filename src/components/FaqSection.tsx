import type { Faq } from "@/data/faq";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";

export function FaqSection({ faqs, title = "Questions we get a lot", id = "faq" }: { faqs: Faq[]; title?: string; id?: string }) {
  return (
    <section id={id} className="bg-white py-16 sm:py-20">
      <JsonLd data={faqSchema(faqs)} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
        <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-bold">
                {faq.question}
                <span aria-hidden className="text-xl transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-ink/70">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
