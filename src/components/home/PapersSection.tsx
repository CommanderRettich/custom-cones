import { papers, strainPrint, formatEur } from "@/data/catalog";
import { StrainChips } from "./StrainChips";

export function PapersSection() {
  return (
    <section id="papers" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Papers & prints</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {papers.map((p) => (
            <li key={p.slug} className="flex items-start gap-4 rounded-2xl border border-ink/10 p-5">
              <span aria-hidden className="mt-1 h-6 w-6 shrink-0 rounded-full border border-ink/20" style={{ backgroundColor: p.color }} />
              <div>
                <p className="font-display font-bold">
                  {p.name}
                  {p.group === "coloured" ? <span className="ml-2 text-xs font-medium text-ink/50">Coloured</span> : null}
                </p>
                <p className="mt-1 text-sm text-ink/70">{p.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8 rounded-2xl bg-ink p-6 text-white sm:p-8">
          <h3 className="text-2xl font-extrabold">Printed strain names</h3>
          <p className="mt-2 text-white/70">
            {strainPrint.format}, {strainPrint.perBox} per box, {formatEur(strainPrint.priceEur)}. Perfect for coffeeshops and clubs that sort by strain.
          </p>
          <div className="mt-6">
            <StrainChips />
          </div>
        </div>
      </div>
    </section>
  );
}
