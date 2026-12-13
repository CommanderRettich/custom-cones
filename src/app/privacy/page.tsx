import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection, LegalValue } from "@/components/legal/LegalPage";
import { legal } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${legal.name} processes personal data on custom-cones.com`,
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

const rights = [
  ["Access", "Article 15 GDPR"],
  ["Rectification", "Article 16 GDPR"],
  ["Erasure", "Article 17 GDPR"],
  ["Restriction of processing", "Article 18 GDPR"],
  ["Data portability", "Article 20 GDPR"],
  ["Objection to processing based on legitimate interests", "Article 21 GDPR"],
] as const;

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <LegalSection title="1. Controller">
        <p>The controller within the meaning of the General Data Protection Regulation (GDPR) is:</p>
        <p>
          <strong className="text-ink">{legal.name}</strong>
          <br />
          <LegalValue value={legal.street} />
          <br />
          <LegalValue value={legal.postalCode} /> <LegalValue value={legal.city} />
          <br />
          {legal.country}
          <br />
          Email: <LegalValue value={legal.email} />
          <br />
          Phone: <LegalValue value={legal.phone} />
        </p>
        <p>Further company details are listed in our <Link href="/imprint" className="underline hover:text-ink">imprint</Link>.</p>
      </LegalSection>

      <LegalSection title="2. Hosting and server logs">
        <p>
          This website is hosted by Vercel Inc., USA. When you open a page, your browser sends technical data to
          Vercel&apos;s servers: IP address, date and time of the request, the page requested, referrer URL, browser
          type and operating system. Vercel processes this data on our behalf to deliver the website, keep it
          secure and fend off attacks. The legal basis is our legitimate interest in a secure and reliable website
          (Article 6(1)(f) GDPR).
        </p>
        <p>
          Vercel is certified under the EU-U.S. Data Privacy Framework. Transfers to Vercel in the USA are
          therefore based on the European Commission&apos;s adequacy decision (Article 45 GDPR). Details:{" "}
          <a href="https://vercel.com/legal/privacy-policy" className="underline hover:text-ink" rel="noopener noreferrer">
            vercel.com/legal/privacy-policy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="3. Country detection and age check">
        <p>
          Rolling papers and cones may only be offered to adults, and the minimum age differs by market (18 or 21).
          To show the right age check, our server reads the country that Vercel derives from your IP address. We
          do not store the IP address or the country; only the resulting region is kept in a cookie on your device. The
          legal basis is our legitimate interest in complying with youth protection rules (Article 6(1)(f) GDPR)
          and our legal obligations (Article 6(1)(c) GDPR).
        </p>
      </LegalSection>

      <LegalSection title="4. Cookies and local storage">
        <p>
          We do not set advertising or analytics cookies, and no analytics or tag manager service is active on this
          website.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <code className="text-ink">cc_region</code>: stores your sales region (&quot;us&quot; or rest of world)
            so the age check matches your market. Deleted after 24 hours.
          </li>
          <li>
            <code className="text-ink">cc_age_ok</code>: stores that you confirmed your age, so the age check does
            not appear on every page. Deleted after 30 days.
          </li>
          <li>
            Local storage entry <code className="text-ink">tracked:&lt;request reference&gt;</code>: set on the
            confirmation page after you submit a request and records that this request was already counted, so a
            reload does not count it twice. It is read only by your browser, is not sent to us or anyone else, and
            stays until you clear your browser data.
          </li>
        </ul>
        <p>
          The two cookies are strictly necessary to provide the website you requested, so no consent is required
          (Section 25(2) of the German Telecommunications Digital Services Data Protection Act, TDDDG). The legal basis
          for any related processing is Article 6(1)(f) GDPR. You can delete cookies and local storage in your
          browser settings at any time; the age check will then appear again.
        </p>
      </LegalSection>

      <LegalSection title="5. Fonts">
        <p>
          The fonts on this website are delivered from our own server together with the website. Your browser does
          not connect to Google or any other font provider.
        </p>
      </LegalSection>

      <LegalSection title="6. Sample pack, proof generator and configurator">
        <p>
          When you request a sample pack, a design proof or a quote, we process the data you enter: company name,
          email address, delivery address (sample pack and proof), your business stage, and your product choices
          such as paper, size, colours and brand name. We use this data only to handle your request and to prepare
          a possible contract. The legal basis is Article 6(1)(b) GDPR.
        </p>
        <p>
          A logo you upload in the proof generator stays in your browser to render the preview. It is not uploaded
          to our servers; we only receive its file name.
        </p>
        <p>
          Your request is handled by our sales team. We do not share it with third parties for their own purposes.
        </p>
      </LegalSection>

      <LegalSection title="7. Contact by email">
        <p>
          If you email us, we process your email address and the content of your message to answer your enquiry.
          The legal basis is Article 6(1)(b) GDPR where your enquiry relates to a contract or quote, and otherwise
          our legitimate interest in answering enquiries (Article 6(1)(f) GDPR).
        </p>
      </LegalSection>

      <LegalSection title="8. Storage period">
        <p>
          We delete personal data as soon as it is no longer needed for the purpose for which we collected it.
          Requests that do not lead to an order are deleted once the conversation has ended. Where commercial or tax
          law requires us to keep records, for example for orders and invoices, we keep them for the statutory
          retention period and then delete them.
        </p>
      </LegalSection>

      <LegalSection title="9. Your rights">
        <p>You have the following rights regarding your personal data:</p>
        <ul className="list-disc space-y-1 pl-5">
          {rights.map(([right, article]) => (
            <li key={article}>
              {right} ({article})
            </li>
          ))}
        </ul>
        <p>
          To exercise your rights, contact us at <LegalValue value={legal.email} />.
        </p>
      </LegalSection>

      <LegalSection title="10. Right to lodge a complaint">
        <p>
          You have the right to lodge a complaint with a supervisory authority (Article 77 GDPR), in particular in
          the EU member state where you live or work. The authority responsible for us is:
        </p>
        <p>
          Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW)
          <br />
          Postfach 20 04 44
          <br />
          40102 Düsseldorf
          <br />
          Germany
          <br />
          <a href="https://www.ldi.nrw.de" className="underline hover:text-ink" rel="noopener noreferrer">
            www.ldi.nrw.de
          </a>
        </p>
      </LegalSection>

      <LegalSection title="11. Automated decisions">
        <p>We do not use automated decision-making or profiling within the meaning of Article 22 GDPR.</p>
      </LegalSection>

      <LegalSection title="12. Changes">
        <p>
          We update this policy when our website or the law changes. The current version always applies.
        </p>
        <p>Last updated: {legal.privacyUpdated}</p>
      </LegalSection>
    </LegalPage>
  );
}
