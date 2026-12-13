import Link from "next/link";
import { ContactEmails } from "@/components/ContactEmails";
import { company, crossLinks } from "@/data/site";
import { Logo } from "./Logo";

const footerLinks = [
  {
    title: "Cones",
    links: [
      { href: "/cones/109mm", label: "King Size 109 mm" },
      { href: "/cones/84mm", label: "Small 1¼ 84 mm" },
      { href: "/cones/140mm", label: "Party 140 mm and larger" },
      { href: "/cones/hemp", label: "Hemp cones" },
      { href: "/cones/natural-brown", label: "Natural brown cones" },
      { href: "/cones/white", label: "White cones" },
    ],
  },
  {
    title: "Bulk & brand",
    links: [
      { href: "/bulk-cones", label: "Bulk cones" },
      { href: "/bulk-cones/1000", label: "1,000 cones per box" },
      { href: "/custom-cones", label: "Custom cones" },
      { href: "/cones/strain-printed", label: "Strain printed cones" },
      { href: "/cones/colored", label: "Coloured cones" },
      { href: "/whitelabel", label: "White label cones" },
      { href: "/proof-generator", label: "Proof generator" },
      { href: "/configurator", label: "Configurator" },
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/compare/109mm-vs-84mm", label: "109 mm vs 84 mm" },
      { href: "/compare/white-vs-brown", label: "White vs brown paper" },
      { href: "/markets/germany", label: "Cones in Germany" },
      { href: "/markets/california", label: "Cones in California" },
      { href: "/samples", label: "Free sample pack" },
      { href: "/about", label: "About us" },
    ],
  },
];

const legalLinks = [
  { href: "/imprint", label: "Imprint" },
  { href: "/privacy", label: "Privacy policy" },
];

export function Footer() {
  return (
    <footer className="bg-ink px-6 py-12 text-[#bbb]">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="text-sm leading-relaxed">
            <p className="text-white"><Logo /></p>
            <p className="mt-2">
              {company.legalName}, {company.city}, since {company.since}
            </p>
            <p className="mt-1">
              <ContactEmails />
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            {crossLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-brand hover:underline" title={link.note}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
          {footerLinks.map((group) => (
            <div key={group.title}>
              <p className="font-display text-xs font-bold uppercase tracking-widest text-white">{group.title}</p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-brand">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <nav aria-label="Legal" className="mt-8 border-t border-white/10 pt-6">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-brand">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        </nav>
      </div>
    </footer>
  );
}
