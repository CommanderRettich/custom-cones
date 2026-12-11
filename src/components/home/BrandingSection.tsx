import Link from "next/link";

const options = [
  { title: "Filter print", text: "Your logo or name on the filter tip, in up to two colours." },
  { title: "Paper", text: "Original, Natural, Hemp or coloured paper, printed if you want." },
  { title: "Packaging", text: "Blister, slidebox, tubes or bulk boxes in your design." },
];

export function BrandingSection() {
  return (
    <section id="your-brand" className="bg-brand py-16 text-ink sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Your brand on every cone</h2>
        <p className="mt-3 max-w-2xl text-ink/80">Production takes 6 weeks from the day you approve your proof.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {options.map((o) => (
            <li key={o.title} className="rounded-2xl bg-white/70 p-6">
              <h3 className="text-xl font-extrabold">{o.title}</h3>
              <p className="mt-2 text-ink/80">{o.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/proof-generator" className="rounded-full bg-ink px-6 py-3 font-display font-bold text-white hover:bg-ink/85">
            See your logo on a cone
          </Link>
          <Link href="/configurator" className="rounded-full border border-ink px-6 py-3 font-display font-bold hover:bg-white/50">
            Configure your cone
          </Link>
        </div>
      </div>
    </section>
  );
}
