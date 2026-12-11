import { bulkPrices, formatEur } from "@/data/catalog";

export function PriceTable() {
  return (
    <section id="pricing" className="scroll-mt-24 bg-white px-6 py-[88px]">
      <div className="mx-auto max-w-[1100px]">
        <h2 className="font-display text-[32px] font-extrabold leading-tight tracking-tight sm:text-[42px]">Bulk list prices 2026</h2>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          List price per box 2026, excluding VAT and shipping. 4 boxes to a master carton. No minimum order. Resellers and
          distributors get partner prices on request.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="t w-full min-w-[760px]">
            <thead>
              <tr>
                <th scope="col" className="bg-mist">Size</th>
                <th scope="col" className="bg-mist">Length / filter</th>
                <th scope="col" className="bg-mist !text-right">Per box</th>
                <th scope="col" className="bg-mist !text-right">Original</th>
                <th scope="col" className="bg-mist !text-right">Natural</th>
                <th scope="col" className="bg-mist !text-right">Hemp</th>
              </tr>
            </thead>
            <tbody>
              {bulkPrices.map((row) => (
                <tr key={`${row.size}-${row.dims}`}>
                  <th scope="row">{row.size}</th>
                  <td className="text-muted">{row.dims}</td>
                  <td className="!text-right tabular-nums">{row.perBox}</td>
                  <td className="!text-right tabular-nums">{formatEur(row.original)}</td>
                  <td className="!text-right tabular-nums">{formatEur(row.natural)}</td>
                  <td className="!text-right tabular-nums">{formatEur(row.hemp)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Coloured Cones® (Pink Blush, Blue Breeze, Green Glow): King Size 1,000 per box €49.30, King Size de Luxe 800 per
          box €44.45. Printed strain names: €49.95 per box. Prices subject to change, for example due to excise duties.
        </p>
      </div>
    </section>
  );
}
