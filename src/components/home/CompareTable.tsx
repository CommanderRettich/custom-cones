const rows = [
  ["On the market", "A few years", "Since 1994, inventor of the pre-rolled cone"],
  ["Who else they make for", "Not stated", "RAW®, Zig-Zag®, Smoking® and new brands"],
  ["Prices", "Only on request", "List prices published per box"],
  ["Minimum order", "\"Low\", not quantified", "None on stock bulk, from one box"],
  ["Custom lead time", "Not stated", "6 weeks after proof approval"],
  ["Sample pack", "Not offered", "Free, including shipping, sent in 2 business days"],
  ["Testing", "Not documented", "Heavy metals, pesticides, microbiology"],
];

export function CompareTable() {
  return (
    <section className="bg-white px-6 py-[88px]">
      <div className="mx-auto max-w-[1000px]">
        <h2 className="font-display text-[32px] font-extrabold leading-tight tracking-tight sm:text-[42px]">Why brands switch to us</h2>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          Most custom cone suppliers make you send an inquiry before you learn anything. We put the facts on the page.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="t w-full min-w-[640px]">
            <thead>
              <tr>
                <th scope="col" className="w-[28%] bg-mist !text-sm"><span className="sr-only">Topic</span></th>
                <th scope="col" className="w-[36%] bg-mist !text-sm">Typical custom cone supplier</th>
                <th scope="col" className="w-[36%] bg-brand !text-sm text-ink">Custom Cones</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([topic, them, us]) => (
                <tr key={topic}>
                  <th scope="row">{topic}</th>
                  <td className="text-muted">{them}</td>
                  <td className="bg-brand-soft font-semibold">{us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
