import Image from "next/image";
import Link from "next/link";

const stats = [
  { value: "30+ yrs", label: "making cones, since 1994" },
  { value: "12 countries", label: "where The Original Cones® are sold" },
  { value: "No MOQ", label: "on stock bulk, from one box" },
  { value: "2 to 5 days", label: "across Europe from Rotterdam" },
];

export function Hero() {
  return (
    <section className="bg-ink px-6 pb-[88px] pt-16 text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-12">
        <div className="min-w-0 flex-[1_1_520px]">
          <p className="text-sm font-bold uppercase tracking-[2px] text-brand">The original pre-rolled cone since 1994</p>
          <h1 className="mt-4 font-display text-[40px] font-extrabold leading-[1.05] tracking-tight sm:text-[62px]">
            Bulk cones from the people who invented them.
          </h1>
          <p className="mt-6 max-w-[600px] text-lg leading-relaxed text-[#ccc]">
            The same factory that makes cones for RAW®, Zig-Zag® and Smoking®. Eleven sizes, three papers, colours and
            printed strain names, with prices on the page and no minimum order on stock bulk.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#sample" className="rounded-full bg-brand px-7 py-4 font-bold text-ink hover:brightness-95">
              Order your free sample pack
            </Link>
            <Link href="#pricing" className="rounded-full border-2 border-white/40 px-7 py-[14px] font-bold text-white hover:bg-white/10">
              See prices
            </Link>
          </div>
          <dl className="mt-12 grid max-w-[560px] grid-cols-2 gap-x-8 gap-y-6">
            {stats.map((s) => (
              <div key={s.value} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-[#bbb]">{s.label}</dt>
                <dd className="font-display text-[28px] font-extrabold text-brand">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 flex-[1_1_380px]">
          <Image
            src="/images/hero-bulk-box.jpg"
            alt="Bulk box of The Original Cones"
            width={739}
            height={957}
            priority
            sizes="(min-width: 1024px) 480px, 100vw"
            className="aspect-[4/5] w-full rounded-3xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}
