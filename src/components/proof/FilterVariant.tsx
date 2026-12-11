import { LOGO_WIDTH_MM } from "@/data/proof";

// Nahansicht des Filters, abgewickelt als Rechteck (Filterlänge × 16 mm), 1 Einheit = 1 mm.
const FILTER_HEIGHT = 16;

export type Variant = "logo" | "name" | "logo-name";

export function FilterVariant({
  variant,
  tipMm,
  logoUrl,
  logoHeightMm,
  brandName,
  inkColor,
}: {
  variant: Variant;
  tipMm: number;
  logoUrl: string | null;
  logoHeightMm: number;
  brandName: string;
  inkColor: string;
}) {
  const cx = tipMm / 2;
  const cy = FILTER_HEIGHT / 2;
  const showLogo = variant !== "name" && logoUrl;
  const showName = variant !== "logo" && brandName;
  const logoH = Math.min(logoHeightMm, FILTER_HEIGHT - 2);
  const nameY = variant === "logo-name" && showLogo ? cy + logoH / 2 + 2.6 : cy + 1.2;
  const logoY = variant === "logo-name" && showName ? cy - logoH / 2 - 1.6 : cy - logoH / 2;
  const label = { logo: "Logo", name: "Name", "logo-name": "Logo + name" }[variant];
  return (
    <figure className="rounded-xl border border-ink/10 bg-white p-3">
      <svg viewBox={`-2 -2 ${tipMm + 4} ${FILTER_HEIGHT + 4}`} className="w-full print:w-(--true-w)" style={{ "--true-w": `${tipMm + 4}mm` } as React.CSSProperties} role="img" aria-label={`Filter tip, variant ${label}`}>
        <rect x={0} y={0} width={tipMm} height={FILTER_HEIGHT} fill="#FFFFFF" stroke="#0F0F0F" strokeWidth={0.2} />
        {showLogo ? (
          <image href={logoUrl} x={cx - LOGO_WIDTH_MM / 2} y={logoY} width={LOGO_WIDTH_MM} height={logoH} preserveAspectRatio="xMidYMid meet" />
        ) : null}
        {showName ? (
          <text x={cx} y={nameY} textAnchor="middle" fontSize={2.6} fontWeight={700} fill={inkColor} fontFamily="var(--font-poppins), sans-serif">
            {brandName}
          </text>
        ) : null}
        {!showLogo && !showName ? (
          <text x={cx} y={cy + 1} textAnchor="middle" fontSize={2} fill="#999">
            {variant === "name" ? "Enter your brand name" : "Upload your logo"}
          </text>
        ) : null}
      </svg>
      <figcaption className="mt-2 text-center text-sm font-semibold">
        {label}
        <span className="hidden font-normal print:inline">, printed at 1:1 scale</span>
      </figcaption>
    </figure>
  );
}
