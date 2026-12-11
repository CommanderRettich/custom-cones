import Link from "next/link";
import { bulkPrices, formatEur } from "@/data/catalog";

export function PriceTable() {
  return (
    <section id="prices" className="bg-neutral-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Bulk prices 2026</h2>
        <p className="mt-3 max-w-2xl text-ink/70">List prices per box. No minimum order on stock items.</p>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-ink text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-display">Size</th>
                <th scope="col" className="px-4 py-3 font-display">Cones per box</th>
                <th scope="col" className="px-4 py-3 text-right font-display">Original</th>
                <th scope="col" className="px-4 py-3 text-right font-display">Natural</th>
                <th scope="col" className="px-4 py-3 text-right font-display">Hemp</th>
              </tr>
            </thead>
            <tbody>
              {bulkPrices.map((row) => (
                <tr key={row.size} className="border-t border-ink/10">
                  <th scope="row" className="px-4 py-3 font-semibold">{row.size}</th>
                  <td className="px-4 py-3">{row.perBox}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{formatEur(row.original)}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{formatEur(row.natural)}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{formatEur(row.hemp)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-ink/70">
          Reseller or distributor? Partner prices on request.{" "}
          <Link href="#sample" className="font-semibold underline">Tell us your monthly volume</Link>.
        </p>
      </div>
    </section>
  );
}
