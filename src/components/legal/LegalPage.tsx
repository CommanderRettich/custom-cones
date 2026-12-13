import type { ReactNode } from "react";
import { isPlaceholder } from "@/content/legal";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-3xl font-extrabold text-ink md:text-4xl">{title}</h1>
      <div className="mt-10 space-y-10 text-[15px] leading-7 text-muted">{children}</div>
    </article>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      {children}
    </section>
  );
}

/** Zeigt einen Firmenwert; offene Platzhalter sind gelb hinterlegt, damit sie vor dem Livegang auffallen */
export function LegalValue({ value }: { value: string }) {
  if (!isPlaceholder(value)) return <>{value}</>;
  return <mark className="rounded bg-brand-soft px-1 font-mono text-sm text-ink">{value}</mark>;
}
