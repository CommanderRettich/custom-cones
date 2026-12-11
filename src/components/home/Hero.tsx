import Link from "next/link";

const stats = [
  { value: "30+", label: "years making cones" },
  { value: "No MOQ", label: "on stock items" },
  { value: "2 to 5 days", label: "delivery in the EU" },
];

export function Hero() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
        <p className="font-display text-sm font-bold uppercase tracking-widest text-brand">Pre-rolled cones since 1994</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          Bulk cones from the people who invented them.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/70">
          Stock cones by the box, your own brand on filter, paper and packaging. Try them first: the sample pack is free.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#sample" className="rounded-full bg-brand px-6 py-3 font-display font-bold text-ink hover:brightness-95">
            Get your free sample pack
          </Link>
          <Link href="#prices" className="rounded-full border border-white/30 px-6 py-3 font-display font-bold hover:bg-white/10">
            See bulk prices
          </Link>
        </div>
        <dl className="mt-12 grid max-w-3xl grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-extrabold text-brand">{s.value}</dd>
              <dd className="mt-1 text-sm text-white/70">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
