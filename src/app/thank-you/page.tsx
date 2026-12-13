import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmails } from "@/components/ContactEmails";
import { TrackOnMount } from "@/components/TrackOnMount";
import { TEST_MODE } from "@/data/site";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false },
};

const copy = {
  sample: {
    title: "Your sample pack is on its way.",
    text: "We ship within 2 working days. You will get a confirmation by email.",
    event: "sample_pack_conversion",
  },
  proof: {
    title: "Your proof is with our designers.",
    text: "They check the colours and send you a print-ready proof. Your free sample pack comes with it.",
    event: "proof_request",
  },
  configurator: {
    title: "Thanks for your request.",
    text: "We will get back to you with a quote and a sample pack for your configuration.",
    event: "configurator_request",
  },
} as const;

type Kind = keyof typeof copy;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ type?: string; ref?: string }> }) {
  const { type, ref } = await searchParams;
  const requestRef = typeof ref === "string" && UUID.test(ref) ? ref : null;
  const kind: Kind = type === "proof" || type === "configurator" ? type : "sample";
  const c = copy[kind];
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <TrackOnMount event={c.event} requestRef={requestRef} />
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{c.title}</h1>
      <p className="mt-4 text-ink/70">{c.text}</p>
      {TEST_MODE ? (
        <p className="mt-6 rounded-lg bg-brand/20 p-3 text-sm">
          Test mode: this request was checked but not sent.
        </p>
      ) : null}
      <p className="mt-6 text-sm text-ink/70">
        Questions? Write to <ContactEmails />.
      </p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-ink px-6 py-3 font-display font-bold text-white">
        Back to the homepage
      </Link>
    </section>
  );
}
