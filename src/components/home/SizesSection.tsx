import Link from "next/link";
import { ConeDrawing } from "@/components/ConeDrawing";
import { formatFill, missingSizeCount, sizes } from "@/data/catalog";

export function SizesSection() {
  return (
    <section id="sizes" className="bg-neutral-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Every size, from Singles to Giga</h2>
        <p className="mt-3 max-w-2xl text-ink/70">
          From 0.4 g in a Singles cone up to 13.2 g in a Giga. Drawings show the lengths to scale.
        </p>
        <div className="mt-8 flex aspect-[16/5] items-center justify-center rounded-2xl border-2 border-dashed border-ink/20 bg-white p-6 text-center text-sm text-ink/50">
          [Official size chart by The Original Cones]
        </div>
        <ul className="mt-8 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-white">
          {sizes.map((s) => (
            <li key={s.slug} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-4 sm:grid-cols-[12rem_1fr_6rem]">
              <div>
                <p className="font-display font-bold">
                  {s.href ? (
                    <Link href={s.href} className="hover:underline">{s.name}</Link>
                  ) : (
                    s.name
                  )}
                </p>
                <p className="text-xs text-ink/60">
                  {s.lengthMm} mm{ s.tipMm ? `, ${s.tipMm} mm tip` : ""}
                </p>
              </div>
              <ConeDrawing
                lengthMm={s.lengthMm}
                tipMm={s.tipMm}
                title={`${s.name}, ${s.lengthMm} mm`}
                className="col-span-2 h-8 w-full sm:col-span-1 sm:row-start-1 sm:col-start-2 sm:h-10"
              />
              <p className="row-start-1 text-right font-display font-bold sm:col-start-3">{formatFill(s.fillG)}</p>
            </li>
          ))}
          {missingSizeCount > 0 ? (
            <li className="px-4 py-4 text-sm text-ink/50">[{missingSizeCount} more formats from the size list]</li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
