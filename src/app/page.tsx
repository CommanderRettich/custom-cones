import { Hero } from "@/components/home/Hero";
import { CompareTable } from "@/components/home/CompareTable";
import { SizesSection } from "@/components/home/SizesSection";
import { PapersSection } from "@/components/home/PapersSection";
import { PriceTable } from "@/components/home/PriceTable";
import { BrandingSection } from "@/components/home/BrandingSection";
import { RawQuote } from "@/components/home/RawQuote";
import { TubesSection } from "@/components/home/TubesSection";
import { SampleSection } from "@/components/sample/SampleSection";
import { FaqSection } from "@/components/FaqSection";
import { homeFaq } from "@/data/faq";

export default function Home() {
  return (
    <>
      <Hero />
      <CompareTable />
      <RawQuote />
      <SizesSection />
      <PapersSection />
      <TubesSection />
      <PriceTable />
      <BrandingSection />
      <SampleSection />
      <FaqSection faqs={homeFaq} />
    </>
  );
}
