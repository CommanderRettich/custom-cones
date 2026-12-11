import Image from "next/image";
import Link from "next/link";
import { formatFill, sizes, type Size } from "@/data/catalog";

// Maßstab 2 px je mm wie im Board; Mund links, Filter rechts.
function ConeToScale({ size }: { size: Size }) {
  const len = size.lengthMm;
  const tip = size.tipMm ?? 26;
  const mouth = 8 + len * 0.11;
  const end = 7 + tip * 0.07;
  const w = len * 2 + 8;
  const h = Math.round(mouth + 8);
  const cy = 4 + mouth / 2;
  const xEnd = w - 4;
  const xFilter = xEnd - tip * 2;
  const r = (x: number) => mouth / 2 - ((mouth - end) / 2) * ((x - 4) / (xEnd - 4));
  const f = (n: number) => n.toFixed(1);
  const label = `${size.name} cone, ${len} mm with ${tip} mm filter, holds ${formatFill(size.fillG)}`;
  return (
    <svg role="img" aria-label={label} width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block h-auto max-w-full">
      <polygon
        points={`4,4 ${xEnd},${f(cy - end / 2)} ${xEnd},${f(cy + end / 2)} 4,${f(4 + mouth)}`}
        fill="#fff"
        stroke="#111"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <line x1={xFilter} y1={f(cy - r(xFilter))} x2={xFilter} y2={f(cy + r(xFilter))} stroke="#111" strokeWidth={1.5} />
      <line x1={xFilter + 4} y1={f(cy - r(xFilter + 4) + 2)} x2={xEnd - 3} y2={f(cy - r(xEnd - 3) + 2)} stroke="#111" strokeWidth={0.8} strokeDasharray="3 3" />
      <line x1={xFilter + 4} y1={f(cy + r(xFilter + 4) - 2)} x2={xEnd - 3} y2={f(cy + r(xEnd - 3) - 2)} stroke="#111" strokeWidth={0.8} strokeDasharray="3 3" />
    </svg>
  );
}

export function SizesSection() {
  return (
    <section id="sizes" className="scroll-mt-24 bg-white px-6 py-[88px]">
      <div className="mx-auto max-w-[1100px]">
        <h2 className="font-display text-[32px] font-extrabold leading-tight tracking-tight sm:text-[42px]">Every size, and how much it holds</h2>
        <p className="mt-3 text-lg leading-relaxed text-muted">From the 0.4 g Singles to the 13.2 g Giga. Pick by fill weight, not just length.</p>
        <Image
          src="/images/size-chart.jpg"
          alt="The Original Cones size chart with fill weights for every format"
          width={2400}
          height={720}
          sizes="(min-width: 1148px) 1100px, 100vw"
          className="mt-8 mb-8 block w-full rounded-[20px]"
        />
        <div className="flex gap-5 border-b-2 border-ink pb-2 text-[13px] font-bold uppercase tracking-[1px] text-muted">
          <div className="w-[150px] flex-none sm:w-[190px]">Size</div>
          <div className="w-[70px] flex-none">Fill</div>
          <div className="hidden sm:block">Drawn to scale</div>
        </div>
        <ul>
          {sizes.map((s) => (
            <li key={s.slug} className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#eee] py-3">
              <div className="w-[150px] flex-none sm:w-[190px]">
                <p className="text-[15px] font-bold">
                  {s.href ? (
                    <Link href={s.href} className="hover:underline">
                      {s.name}
                    </Link>
                  ) : (
                    s.name
                  )}
                </p>
                <p className="text-[13px] text-muted">
                  {s.lengthMm} mm · filter {s.tipMm ?? 26} mm
                </p>
              </div>
              <p className="w-[70px] flex-none font-display text-base font-bold">{formatFill(s.fillG)}</p>
              <div className="min-w-0 flex-[1_1_300px]">
                <ConeToScale size={s} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
