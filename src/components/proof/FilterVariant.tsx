

// Nahansicht des Filters, abgewickelt als Rechteck (Filterlänge × 16 mm), 1 Einheit = 1 mm.
const FILTER_HEIGHT = 16;

// Breite Glyphen (z. B. "WWWW") sprengen die Schätzung: nach dem Rendern messen und notfalls auf die Filterbreite stauchen
function fitText(el: SVGTextElement | null, maxWidth: number) {
  if (!el) return;
  measure(el, maxWidth);
  // Poppins kann nach dem ersten Rendern laden und die Breite ändern
  void document.fonts.ready.then(() => measure(el, maxWidth));
}

function measure(el: SVGTextElement, maxWidth: number) {
  el.removeAttribute("textLength");
  el.removeAttribute("lengthAdjust");
  if (el.getComputedTextLength() > maxWidth) {
    el.setAttribute("textLength", String(maxWidth));
    el.setAttribute("lengthAdjust", "spacingAndGlyphs");
  }
}

export type Variant = "logo" | "name" | "logo-name";

export function FilterVariant({
  variant,
  tipMm,
  logoUrl,
  logoWidthMm,
  logoHeightMm,
  brandName,
  inkColor,
  details = [],
}: {
  variant: Variant;
  tipMm: number;
  logoUrl: string | null;
  logoWidthMm: number;
  logoHeightMm: number;
  brandName: string;
  inkColor: string;
  details?: string[];
}) {
  const cx = tipMm / 2;
  const cy = FILTER_HEIGHT / 2;
  const showLogo = variant !== "name" && logoUrl;
  const showName = variant !== "logo" && brandName;
  // Schrift so weit verkleinern, dass der Name mit 1 mm Rand auf den Filter passt (Zeichenbreite ≈ 0,62 × Schriftgröße)
  const fontSize = Math.min(2.6, (tipMm - 2) / (Math.max(brandName.length, 1) * 0.62));
  // Logo + Name: beide als ein Block mit 1 mm Rand oben und unten; Textblock = Schriftgröße × 1,25 (mit Unterlänge)
  const combined = Boolean(showLogo && showName);
  const gap = 0.8;
  const textH = fontSize * 1.25;
  const logoH = combined ? Math.min(logoHeightMm, FILTER_HEIGHT - 2 - gap - textH) : logoHeightMm;
  const logoW = logoHeightMm > 0 ? logoWidthMm * (logoH / logoHeightMm) : logoWidthMm;
  const top = cy - (logoH + gap + textH) / 2;
  const logoY = combined ? top : cy - logoH / 2;
  const nameY = combined ? top + logoH + gap + fontSize : cy + fontSize / 2;
  const label = { logo: "Logo on filter", name: "Name on filter", "logo-name": "Logo + name" }[variant];
  return (
    <figure className="min-w-0">
      <svg viewBox={`-2 -2 ${tipMm + 4} ${FILTER_HEIGHT + 4}`} className="w-full print:w-(--true-w)" style={{ "--true-w": `${tipMm + 4}mm` } as React.CSSProperties} role="img" aria-label={`Filter tip, variant ${label}`}>
        <rect x={0} y={0} width={tipMm} height={FILTER_HEIGHT} fill="#FFFFFF" stroke="#0F0F0F" strokeWidth={0.2} />
        {showLogo ? (
          <image href={logoUrl} x={cx - logoW / 2} y={logoY} width={logoW} height={logoH} preserveAspectRatio="xMidYMid meet" />
        ) : null}
        {showName ? (
          <text ref={(el) => fitText(el, tipMm - 2)} x={cx} y={nameY} textAnchor="middle" fontSize={fontSize} fontWeight={700} fill={inkColor} fontFamily="var(--font-poppins), sans-serif">
            {brandName}
          </text>
        ) : null}
        {!showLogo && !showName ? (
          <text ref={(el) => fitText(el, tipMm - 2)} x={cx} y={cy + 1} textAnchor="middle" fontSize={2} fill="#999">
            {variant === "name" ? "Your brand name" : "Your logo"}
          </text>
        ) : null}
      </svg>
      <figcaption className="mt-2 text-xs leading-normal text-[#333]">
        <span className="block font-bold">
          {label}
          <span className="hidden font-normal print:inline">, printed at 1:1 scale</span>
        </span>
        {details.map((d) => (
          <span key={d} className="block">
            {d}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
