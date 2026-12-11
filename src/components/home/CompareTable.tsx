const rows = [
  { topic: "Who makes the cones", typical: "Bought in from third-party factories", ours: "Made by the inventors of the pre-rolled cone" },
  { topic: "Minimum order on stock cones", typical: "Often several cartons", ours: "No MOQ, order a single box" },
  { topic: "Samples", typical: "Paid samples, shipping extra", ours: "Free sample pack, shipping included" },
  { topic: "Delivery in the EU", typical: "Often shipped from overseas", ours: "2 to 5 days" },
  { topic: "Custom branding", typical: "Long email threads before a first proof", ours: "Online proof in minutes, production 6 weeks from approval" },
  { topic: "Experience", typical: "A few years in the market", ours: "Since 1994" },
];

export function CompareTable() {
  return (
    <section id="compare" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Why brands switch to us</h2>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-ink/10">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="bg-ink/5">
                <th scope="col" className="px-4 py-3 font-display">&nbsp;</th>
                <th scope="col" className="px-4 py-3 font-display text-ink/60">Typical custom cone supplier</th>
                <th scope="col" className="bg-brand px-4 py-3 font-display">Custom Cones</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.topic} className="border-t border-ink/10">
                  <th scope="row" className="px-4 py-3 font-semibold">{r.topic}</th>
                  <td className="px-4 py-3 text-ink/60">{r.typical}</td>
                  <td className="bg-brand/10 px-4 py-3 font-medium">{r.ours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
