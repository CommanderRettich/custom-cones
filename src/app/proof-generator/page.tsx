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
    <section className="mx-auto max-w-[1240px] px-6 pt-12 pb-[72px]">
      <div className="no-print">
        <h1 className="font-display text-[34px] leading-tight font-extrabold tracking-tight sm:text-[44px]">
          See your logo on the cone in 30 seconds.
        </h1>
        <p className="mt-3 max-w-[720px] text-lg leading-relaxed text-muted">
          Upload your logo. We place it on the filter, read your two main colours and match them to Pantone. Download your
          proof as a PDF to approve it, and our designers take it from there.
        </p>
      </div>
      <div className="mt-10">
        <ProofGenerator />
      </div>
    </section>
  );
}
