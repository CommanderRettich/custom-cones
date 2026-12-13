import Link from "next/link";
import { ConeDrawing } from "@/components/ConeDrawing";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd, breadcrumbSchema, productSchema } from "@/components/seo/JsonLd";
import { sizes } from "@/data/catalog";
import type { SeoPageData } from "@/data/seo-pages";
import { siteUrl } from "@/data/site";

export function SeoPage({ page }: { page: SeoPageData }) {
  const url = `${siteUrl}/${page.path}`;
  const drawn = (page.drawSizes ?? []).map((slug) => sizes.find((s) => s.slug === slug)).filter((s) => s !== undefined);
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: `${siteUrl}/` }, { name: page.h1 }])} />
      {page.product ? (
        <JsonLd
          data={productSchema({
            name: page.product.name,
            description: page.description,
            sku: page.product.sku,
            url,
            category: "Pre-rolled cones",
            material: page.product.material,
            priceEur: page.product.priceEur,
            properties: page.product.properties.map(([name, value]) => ({ name, value })),
          })}
        />
      ) : null}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
            <Link href="/" className="hover:text-ink">Home</Link> / <span className="text-ink">{page.h1}</span>
          </nav>
          <p className="mt-6 font-display text-sm font-bold uppercase tracking-widest text-ink/60">{page.eyebrow}</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">{page.h1}</h1>
          <div className="mt-6 space-y-4 text-lg text-ink/80">
            {page.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/samples" className="rounded-full bg-brand px-6 py-3 font-display font-bold text-ink hover:brightness-95">Free sample pack</Link>
            <Link href="/proof-generator" className="rounded-full border border-ink px-6 py-3 font-display font-bold hover:bg-ink/5">See your logo on a cone</Link>
          </div>
        </div>
      </section>

      {drawn.length > 0 ? (
        <section className="bg-neutral-50 py-12">
          <ul className="mx-auto max-w-4xl space-y-4 px-4 sm:px-6">
            {drawn.map((s) => (
              <li key={s.slug} className="rounded-2xl bg-white p-4">
                <p className="font-display font-bold">{s.name}, {s.lengthMm} mm</p>
                <ConeDrawing lengthMm={s.lengthMm} tipMm={s.tipMm} title={`${s.name}, ${s.lengthMm} mm`} className="mt-2 h-16 w-full" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {page.spec ? (
        <section className="bg-white py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold">Specification</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[28rem] text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-ink">
                    {page.spec.head.map((h) => <th key={h} scope="col" className="py-3 pr-4 font-display font-bold">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {page.spec.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-ink/10">
                      {row.map((cell, i) => i === 0
                        ? <th key={i} scope="row" className="py-3 pr-4 font-semibold">{cell}</th>
                        : <td key={i} className="py-3 pr-4">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : null}

      {page.sections.map((s) => (
        <section key={s.h2} className="bg-white py-8">
          <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold">{s.h2}</h2>
            {s.body.map((p) => <p key={p} className="text-ink/80">{p}</p>)}
          </div>
        </section>
      ))}

      <FaqSection faqs={page.faqs} />

      <section className="border-t border-ink/10 bg-white py-10">
        <div className="mx-auto flex max-w-4xl flex-wrap gap-3 px-4 sm:px-6">
          {page.related.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full border border-ink/20 px-4 py-1.5 text-sm hover:border-ink">{l.label}</Link>
          ))}
        </div>
      </section>
    </>
  );
}
