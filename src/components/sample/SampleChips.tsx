"use client";

import { samplePaperOptions, sampleSizeOptions } from "@/data/sample";
import { toggle, useSampleSelection } from "@/lib/sample-store";
import { cn } from "@/lib/utils";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-full border-2 border-ink px-4 py-2 text-[15px] font-semibold transition",
        active ? "bg-ink text-white" : "bg-transparent text-ink hover:bg-ink/10",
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
        <legend className="mb-3 font-bold">Papers and colours</legend>
        <div className="flex flex-wrap gap-2.5">
          {samplePaperOptions.map((p) => (
            <Chip key={p.value} active={selection.papers.includes(p.value)} onClick={() => toggle("papers", p.value)}>
              <span aria-hidden className="h-3.5 w-3.5 rounded-full border border-ink/30" style={{ backgroundColor: p.color }} />
              {p.label}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 font-bold">Sizes</legend>
        <div className="flex flex-wrap gap-2.5">
          {sampleSizeOptions.map((s) => (
            <Chip key={s.value} active={selection.sizes.includes(s.value)} onClick={() => toggle("sizes", s.value)}>
              {s.label}
            </Chip>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
