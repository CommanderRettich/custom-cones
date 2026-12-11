import Link from "next/link";
import { Logo } from "./Logo";

const navLinks = [
  { href: "/#sizes", label: "Sizes" },
  { href: "/#papers", label: "Papers & prints" },
  { href: "/#tubes", label: "Tubes" },
  { href: "/#pricing", label: "Prices" },
  { href: "/#custom", label: "Your brand" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-ink text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-4">
        <Link href="/" aria-label="Custom Cones, home">
          <Logo sub="by The Original Cones®" />
        </Link>
        <nav aria-label="Main" className="order-last w-full lg:order-none lg:w-auto">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[15px] text-[#ddd]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/#sample" className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-ink hover:brightness-95">
          Free sample pack
        </Link>
      </div>
    </header>
  );
}
