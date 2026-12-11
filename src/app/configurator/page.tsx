import type { Metadata } from "next";
import { Configurator } from "@/components/configurator/Configurator";

export const metadata: Metadata = {
  title: "Configure your cones",
  description: "Choose size, paper, filter tip, print and packaging, then request an offer or a free sample pack.",
  alternates: { canonical: "/configurator" },
};

export default function ConfiguratorPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-display text-sm font-bold uppercase tracking-widest text-ink/60">Configurator</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Configure your cones.</h1>
      <p className="mt-4 max-w-2xl text-ink/70">Size, paper, filter tip, print and packaging. We reply with an offer, or send you the free sample pack first.</p>
      <div className="mt-10">
        <Configurator />
      </div>
    </section>
  );
}
