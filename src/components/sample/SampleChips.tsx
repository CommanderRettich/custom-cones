"use client";

import { papers, sizes } from "@/data/catalog";
import { toggle, useSampleSelection } from "@/lib/sample-store";
import { cn } from "@/lib/utils";

const paperChips = [
  ...papers.map((p) => ({ value: p.slug, label: p.name === "Bio Organic Hemp" ? "Hemp" : p.name, color: p.color })),
  { value: "strain-print", label: "Strain-Print", color: "conic-gradient(#FFC20E, #0F0F0F, #FFB6C1, #87CEEB, #90EE90, #FFC20E)" },
];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition",
        active ? "border-ink bg-ink text-white" : "border-ink/20 bg-white hover:border-ink/50",
      )}
    >
      {children}
    </button>
  );
}

export function SampleChips() {
  const selection = useSampleSelection();
  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="font-display font-bold">Papers and colours</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {paperChips.map((p) => (
            <Chip key={p.value} active={selection.papers.includes(p.value)} onClick={() => toggle("papers", p.value)}>
              <span aria-hidden className="h-3.5 w-3.5 rounded-full border border-ink/20" style={{ background: p.color }} />
              {p.label}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-display font-bold">Sizes</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {sizes.map((s) => (
            <Chip key={s.slug} active={selection.sizes.includes(s.slug)} onClick={() => toggle("sizes", s.slug)}>
              {s.name}
            </Chip>
          ))}
        </div>
      </fieldset>
      {selection.strains.length > 0 ? (
        <p className="text-sm text-ink/70">Strain names: {selection.strains.join(", ")}</p>
      ) : null}
    </div>
  );
}
