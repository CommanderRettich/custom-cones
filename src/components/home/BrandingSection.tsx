import Link from "next/link";

const options = [
  { title: "Filter print", text: "Full colour in food-safe soy ink. M/W, spiral or drilled filter." },
  { title: "Paper", text: "Your watermark or none, one-colour paper print, coloured paper." },
  { title: "Packaging", text: "Bulk, conical packs, blisters, slideboxes, tubes. Foil, Spot UV, matte, embossing." },
  { title: "Price & minimum", text: "6 weeks from approved proof to delivery. Quote within 24 hours." },
];

export function BrandingSection() {
  return (
    <section id="custom" className="scroll-mt-24 bg-ink px-6 py-[88px] text-white">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[680px]">
            <h2 className="font-display text-[32px] font-extrabold leading-tight tracking-tight sm:text-[42px]">Your brand on the cone</h2>
            <p className="mt-3 text-lg leading-relaxed text-[#ccc]">
              For coffeeshops, clubs, dispensaries and brands launching their own line. Bring your design, or our designers
              make it with you.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <Link href="/proof-generator" className="rounded-full bg-brand px-7 py-4 font-bold text-ink hover:brightness-95">
              Upload your logo and see your cone
            </Link>
            <Link href="/configurator" className="text-sm text-[#bbb] underline hover:text-brand">
              Or configure a cone step by step
            </Link>
          </div>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {options.map((o) => (
            <li key={o.title} className="border-t-[3px] border-brand pt-4">
              <h3 className="font-display text-lg font-bold">{o.title}</h3>
              <p className="mt-2 leading-relaxed text-[#bbb]">{o.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
