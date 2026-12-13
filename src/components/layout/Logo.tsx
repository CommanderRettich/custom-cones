export function Logo({ sub }: { sub?: string }) {
  return (
    <span className="font-display text-xl font-extrabold tracking-tight">
      CUSTOM <span className="text-brand">CONES</span>
      {sub ? <span className="ml-2.5 text-xs font-medium tracking-normal text-[#bbb]">{sub}</span> : null}
    </span>
  );
}
