import Link from "next/link";
import { ContactEmails } from "@/components/ContactEmails";
import { company, crossLinks } from "@/data/site";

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

export function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-extrabold text-white">Custom Cones</p>
            <p className="mt-3 text-sm">
              Bulk and custom pre-rolled cones from the people who invented them.
            </p>
            <p className="mt-4 text-sm">
              <span className="block font-semibold text-white">Contact</span>
              <ContactEmails />
            </p>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <p className="font-display text-sm font-bold uppercase tracking-wider text-white">{group.title}</p>
              <ul className="mt-3 space-y-2 text-sm">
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
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            {company.legalName}, {company.city}, since {company.since}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {crossLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-brand" title={link.note}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
