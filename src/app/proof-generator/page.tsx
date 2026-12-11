import type { Metadata } from "next";
import { ProofGenerator } from "@/components/proof/ProofGenerator";

export const metadata: Metadata = {
  title: "Proof generator: your logo on a cone",
  description:
    "Upload your logo and see it on the filter tip of your cone. Pick paper and size, get the closest Pantone colours and download your proof as PDF.",
  alternates: { canonical: "/proof-generator" },
};

export default function ProofGeneratorPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="no-print">
        <p className="font-display text-sm font-bold uppercase tracking-widest text-ink/60">Custom branding</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">See your logo on a cone.</h1>
        <p className="mt-4 max-w-2xl text-ink/70">
          Upload your logo, choose paper and size, and get a proof in three filter variants. Production takes 6 weeks from approval.
        </p>
      </div>
      <div className="mt-10">
        <ProofGenerator />
      </div>
    </section>
  );
}
