import type { Metadata } from "next";
import { LegalPage, LegalSection, LegalValue } from "@/components/legal/LegalPage";
import { legal } from "@/content/legal";

export const metadata: Metadata = {
  title: "Imprint",
  description: `Legal notice of ${legal.name}`,
  alternates: { canonical: "/imprint" },
  robots: { index: false, follow: true },
};

export default function ImprintPage() {
  return (
    <LegalPage title="Imprint">
      <LegalSection title="Service provider">
        <p>Information pursuant to Section 5 of the German Digital Services Act (DDG).</p>
        <p>
          <strong className="text-ink">{legal.name}</strong>
          <br />
          {legal.legalForm}
          <br />
          <LegalValue value={legal.street} />
          <br />
          <LegalValue value={legal.postalCode} /> <LegalValue value={legal.city} />
          <br />
          {legal.country}
        </p>
      </LegalSection>

      <LegalSection title="Represented by">
        <p>
          Managing director (Geschäftsführer): <LegalValue value={legal.managingDirector} />
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Phone: <LegalValue value={legal.phone} />
          <br />
          Email: <LegalValue value={legal.email} />
        </p>
      </LegalSection>

      <LegalSection title="Commercial register">
        <p>
          Entered in the commercial register (Handelsregister)
          <br />
          Register court: <LegalValue value={legal.registerCourt} />
          <br />
          Register number: <LegalValue value={legal.registerNumber} />
        </p>
      </LegalSection>

      <LegalSection title="VAT identification number">
        <p>
          VAT identification number pursuant to Section 27a of the German VAT Act (UStG):{" "}
          <LegalValue value={legal.vatId} />
        </p>
      </LegalSection>

      <LegalSection title="Responsible for content">
        <p>
          Responsible for the editorial content of this website within the meaning of Section 18(2) of the German
          Interstate Media Treaty (MStV):
        </p>
        <p>
          <LegalValue value={legal.contentResponsible} />
          <br />
          <LegalValue value={legal.street} />
          <br />
          <LegalValue value={legal.postalCode} /> <LegalValue value={legal.city} />
          <br />
          {legal.country}
        </p>
      </LegalSection>

      <LegalSection title="Dispute resolution">
        <p>
          The European Commission&apos;s online dispute resolution (ODR) platform was discontinued on 20 July 2025
          under Regulation (EU) 2024/3228, so we no longer link to it.
        </p>
        <p>
          Our offer is aimed at business customers. We are neither obliged nor willing to take part in dispute
          resolution proceedings before a consumer arbitration board.
        </p>
      </LegalSection>

      <LegalSection title="Liability for content and links">
        <p>
          We create the content of this website with care, but we cannot guarantee that it is complete, accurate
          or up to date. Prices, specifications and lead times on this website are not binding offers; the
          written order confirmation applies.
        </p>
        <p>
          This website contains links to external websites. Their operators are solely responsible for their
          content. We checked the linked pages when we set the links and found no unlawful content. If we learn of
          any infringement, we will remove the link without delay.
        </p>
      </LegalSection>

      <LegalSection title="Copyright">
        <p>
          Texts, images and graphics on this website are protected by copyright. Any use beyond what the law
          allows requires our prior written consent.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
