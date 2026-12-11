"use client";

import Image from "next/image";
import { strainImage, strains } from "@/data/catalog";
import { toggle, useSampleSelection } from "@/lib/sample-store";
import { cn } from "@/lib/utils";

// Die 26 Drucke als Bildkacheln. Ein Klick legt die Sorte ins Musterpaket.
export function StrainChips() {
  const selection = useSampleSelection();
  return (
    <div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-x-3 gap-y-[18px]" aria-label="Printed strain names">
        {strains.map((s) => {
          const active = selection.strains.includes(s.name);
          return (
            <li key={s.slug}>
              <button
                type="button"
                aria-pressed={active}
                aria-label={s.name}
                onClick={() => toggle("strains", s.name)}
                className="group flex w-full flex-col items-center gap-1.5 text-center"
              >
                <Image
                  src={strainImage(s)}
                  alt=""
                  width={110}
                  height={110}
                  className={cn(
                    "aspect-square w-full max-w-[110px] rounded-full border-[3px] transition",
                    active ? "border-white ring-4 ring-brand" : "border-brand group-hover:border-white",
                  )}
                />
                <span className="text-[13px] font-bold">{s.name}</span>
                <span className="text-[11px] text-[#999]">{s.code}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-sm text-[#bbb]" aria-live="polite">
        {selection.strains.length === 0
          ? "Tap a print to add it to your free sample pack."
          : `${selection.strains.length} selected for your sample pack.`}
      </p>
    </div>
  );
}
