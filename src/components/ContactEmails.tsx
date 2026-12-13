import { TEST_MODE, contactEmails } from "@/data/site";

// Im Testmodus stehen die Adressen als Text da, ohne mailto-Link, damit kein Testklick
// bei Falk landet. Nach Max' Freigabe TEST_MODE in src/data/site.ts auf false setzen.
export function ContactEmails({ className }: { className?: string }) {
  return (
    <span className={className}>
      {contactEmails.map((email, i) => (
        <span key={email}>
          {i > 0 ? ", " : null}
          {TEST_MODE ? email : <a href={`mailto:${email}`} className="underline hover:text-brand">{email}</a>}
        </span>
      ))}
    </span>
  );
}
