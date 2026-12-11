import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { SampleSection } from "@/components/sample/SampleSection";
import { homeFaq } from "@/data/faq";

export const metadata: Metadata = {
  title: "Free sample pack of bulk cones",
  description: "Build your free sample pack: pick papers, colours and sizes. Free shipping, sent within 2 working days.",
  alternates: { canonical: "/samples" },
};

export default function SamplesPage() {
  return (
    <>
      <SampleSection headingLevel="h1" />
      <FaqSection faqs={homeFaq} />
    </>
  );
}
