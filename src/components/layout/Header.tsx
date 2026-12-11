import Link from "next/link";

const navLinks = [
  { href: "/#sizes", label: "Sizes" },
  { href: "/#papers", label: "Papers & prints" },
  { href: "/#prices", label: "Prices" },
  { href: "/#your-brand", label: "Your brand" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm text-ink">CC</span>
          Custom Cones
        </Link>
        <Link
          href="/#sample"
          className="rounded-full bg-brand px-4 py-2 font-display text-sm font-bold text-ink hover:brightness-95 sm:order-last"
        >
          Free sample pack
        </Link>
        <nav aria-label="Main" className="w-full sm:w-auto">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-white/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
