import Link from "next/link";
import { formatEur, papers, strainPrint } from "@/data/catalog";
import { StrainChips } from "./StrainChips";

const base = papers.filter((p) => p.group === "base");
const coloured = papers.filter((p) => p.group === "coloured");

export function PapersSection() {
  return (
    <section id="papers" className="scroll-mt-24 bg-mist px-6 py-[88px]">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="font-display text-[32px] font-extrabold leading-tight tracking-tight sm:text-[42px]">Papers &amp; prints</h2>
        <p className="mt-3 max-w-[760px] text-lg leading-relaxed text-muted">
          Three standard papers made in Europe, three colours, and King Size de Luxe with printed strain names. All with
          the Cones® watermark.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {base.map((p) => (
            <li key={p.slug} className="rounded-[20px] bg-white p-6">
              <span aria-hidden className="mb-3.5 block h-11 w-11 rounded-full border border-ink/10" style={{ backgroundColor: p.color }} />
              <h3 className="font-display text-[19px] font-bold">{p.name}</h3>
              <p className="mt-1.5 leading-normal text-muted">{p.description}</p>
            </li>
          ))}
          <li className="rounded-[20px] bg-white p-6">
            <span aria-hidden className="mb-3.5 flex gap-1.5">
              {coloured.map((p) => (
                <span key={p.slug} className="block h-11 w-8 rounded-2xl" style={{ backgroundColor: p.color }} />
              ))}
            </span>
            <h3 className="font-display text-[19px] font-bold">Coloured Cones®</h3>
            <p className="mt-1.5 leading-normal text-muted">Pink Blush, Blue Breeze, Green Glow. Coloured, not flavoured.</p>
          </li>
        </ul>
        <div className="mt-6 rounded-[20px] bg-[#111] p-7 text-white">
          <h3 className="font-display text-2xl font-extrabold">Printed strain names</h3>
          <p className="mt-2 mb-6 text-[#ccc]">
            {strainPrint.format}, {strainPrint.perBox} per box, {formatEur(strainPrint.priceEur)}. 26 prints to sort your
            menu by strain or colour code your house blends.
          </p>
          <StrainChips />
          <p className="mt-6 border-t border-white/15 pt-5 text-[#ccc]">
            Your own logo on the filter?{" "}
            <Link href="/proof-generator" className="font-bold text-brand hover:underline">
              Upload it and see your cone
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
