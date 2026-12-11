// Papiere im Proof-Generator (White, Natural, Hemp laut Bauauftrag), Farben aus dem Katalog.
export const proofPapers = [
  { slug: "white", label: "White", color: "#FFFFFF" },
  { slug: "natural", label: "Natural", color: "#C4A882" },
  { slug: "hemp", label: "Hemp", color: "#B9B48A" },
] as const;

export type ProofPaperSlug = (typeof proofPapers)[number]["slug"];

export const LOGO_WIDTH_MM = 10;
/** Höchste Logohöhe auf dem Filter, damit in der Variante "Logo + name" der Name noch Platz hat */
export const LOGO_MAX_HEIGHT_MM = 9;
export const BRAND_NAME_MAX = 30;

/** Logomaße auf dem Filter: 10 mm breit, bei hohen Logos auf die Höchsthöhe verkleinert. */
export function fitLogo(ratio: number): { widthMm: number; heightMm: number; scaled: boolean } {
  const height = LOGO_WIDTH_MM * ratio;
  if (height <= LOGO_MAX_HEIGHT_MM) return { widthMm: LOGO_WIDTH_MM, heightMm: height, scaled: false };
  return { widthMm: LOGO_MAX_HEIGHT_MM / ratio, heightMm: LOGO_MAX_HEIGHT_MM, scaled: true };
}
export const MAX_LOGO_BYTES = 5 * 1024 * 1024;
export const LOGO_TYPES = ["image/png", "image/jpeg", "image/svg+xml"] as const;
/** Filterlänge, wenn sie für ein Format noch nicht belegt ist */
export const DEFAULT_TIP_MM = 26;
