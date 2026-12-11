"use client";

import { strainNames } from "@/data/catalog";
import { toggle, useSampleSelection } from "@/lib/sample-store";
import { cn } from "@/lib/utils";

export const STARS_CHIP = "Stars in 8 colours";

export function StrainChips() {
  const { strains } = useSampleSelection();
  const all: string[] = [...strainNames, STARS_CHIP];
  return (
    <div>
      <ul className="flex flex-wrap gap-2" aria-label="Printed strain names">
        {all.map((name) => {
          const active = strains.includes(name);
          const isStars = name === STARS_CHIP;
          return (
            <li key={name}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => toggle("strains", name)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm font-medium transition",
                  isStars ? "border-brand text-brand" : "border-white/25 text-white",
                  active && (isStars ? "bg-brand text-ink" : "border-white bg-white text-ink"),
                  !active && "hover:border-white/60",
                )}
              >
                {isStars ? "★★★ in 8 colours" : name}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-sm text-white/60" aria-live="polite">
        {strains.length === 0
          ? "Tap the names you want. They go straight into your sample pack."
          : `${strains.length} selected for your sample pack.`}
      </p>
    </div>
  );
}
