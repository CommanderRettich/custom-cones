// Produktdaten der Startseite und der Unterseiten.
// Werte in eckigen Klammern sind offen und kommen aus dem Canvas oder der Retail-Preisliste 2026.

export type Size = {
  slug: string;
  name: string;
  lengthMm: number;
  /** Länge des Kartonfilters in mm, null wenn nicht belegt */
  tipMm: number | null;
  /** Füllmenge in Gramm, null wenn nicht belegt */
  fillG: number | null;
  /** Unterseite, falls vorhanden */
  href?: string;
};

export const sizes: Size[] = [
  { slug: "singles", name: "Singles (Dogwalker)", lengthMm: 70, tipMm: 26, fillG: 0.4 },
  { slug: "small", name: "Small 1¼", lengthMm: 84, tipMm: 26, fillG: null, href: "/cones/84mm" },
  { slug: "king-size", name: "King Size", lengthMm: 109, tipMm: 20, fillG: null, href: "/cones/109mm" },
  { slug: "king-size-de-luxe", name: "King Size de Luxe", lengthMm: 109, tipMm: 26, fillG: null, href: "/cones/109mm" },
  { slug: "reefer", name: "Reefer", lengthMm: 109, tipMm: 40, fillG: null },
  { slug: "bomb", name: "Bomb", lengthMm: 120, tipMm: null, fillG: null },
  { slug: "party", name: "Party", lengthMm: 140, tipMm: null, fillG: null, href: "/cones/140mm" },
  { slug: "super-sized", name: "Super Sized", lengthMm: 180, tipMm: null, fillG: null },
  { slug: "giga", name: "Giga", lengthMm: 280, tipMm: 88, fillG: 13.2 },
];

/** Formate, die im Canvas stehen, hier aber noch fehlen (16 laut Bauauftrag). */
export const missingSizeCount = 16 - sizes.length;

export function formatFill(fillG: number | null): string {
  return fillG === null ? "[g]" : `${fillG.toLocaleString("en-US")} g`;
}

export type Paper = {
  slug: string;
  name: string;
  color: string;
  group: "base" | "coloured";
  description: string;
};

export const papers: Paper[] = [
  { slug: "original", name: "Original", color: "#FFFFFF", group: "base", description: "Classic white paper. Clean look, even burn." },
  { slug: "natural", name: "Natural", color: "#C4A882", group: "base", description: "Unbleached brown paper with a natural feel." },
  { slug: "hemp", name: "Bio Organic Hemp", color: "#6B8E23", group: "base", description: "Organic hemp paper, slow and steady burn." },
  { slug: "pink-blush", name: "Pink Blush", color: "#FFB6C1", group: "coloured", description: "Coloured paper in soft pink." },
  { slug: "blue-breeze", name: "Blue Breeze", color: "#87CEEB", group: "coloured", description: "Coloured paper in light blue." },
  { slug: "green-glow", name: "Green Glow", color: "#90EE90", group: "coloured", description: "Coloured paper in bright green." },
];

export const strainNames = [
  "Haze", "Mix", "Ketama", "Maroc", "Polm", "Weed", "Thai", "Stuff", "White Widow", "Super Skunk",
  "Shiva", "Stoney", "Crystal", "Hasj", "Amnesia", "Bubble Gum", "Afghaan", "Powerplant", "Kush",
] as const;

export const strainPrint = {
  format: "King Size de Luxe",
  perBox: 800,
  priceEur: 49.95,
  starColours: 8,
};

export type PriceRow = {
  size: string;
  perBox: string;
  original: number | null;
  natural: number | null;
  hemp: number | null;
};

/** Bulk-Listenpreise 2026 pro Box. Nur King Size 1.000 ist aus dem Bauauftrag belegt. */
export const bulkPrices: PriceRow[] = [
  { size: "Small 1¼ (84 mm)", perBox: "900", original: null, natural: null, hemp: null },
  { size: "King Size (109 mm)", perBox: "1,000", original: 47.5, natural: 49.3, hemp: 57.75 },
  { size: "King Size de Luxe (109 mm)", perBox: "800", original: null, natural: null, hemp: null },
  { size: "Party (140 mm)", perBox: "[pcs]", original: null, natural: null, hemp: null },
  { size: "Giga (280 mm)", perBox: "[pcs]", original: null, natural: null, hemp: null },
];

export function formatEur(value: number | null): string {
  return value === null
    ? "[€]"
    : new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(value);
}
