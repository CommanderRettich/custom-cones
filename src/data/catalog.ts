// Produktdaten der Startseite und der Unterseiten, Stand Falks Board "Cones Websites" (11.12.2026).

export type Size = {
  slug: string;
  name: string;
  lengthMm: number;
  /** Länge des Kartonfilters in mm */
  tipMm: number | null;
  /** Füllmenge in Gramm */
  fillG: number | null;
  /** Unterseite, falls vorhanden */
  href?: string;
};

export const sizes: Size[] = [
  { slug: "singles", name: "Singles", lengthMm: 70, tipMm: 26, fillG: 0.4 },
  { slug: "small", name: "Small 1¼", lengthMm: 84, tipMm: 26, fillG: 0.6, href: "/cones/84mm" },
  { slug: "small-98", name: "Small", lengthMm: 98, tipMm: 20, fillG: 1.0 },
  { slug: "small-de-luxe", name: "Small de Luxe", lengthMm: 98, tipMm: 26, fillG: 0.8 },
  { slug: "reefer", name: "Reefer (spiral)", lengthMm: 109, tipMm: 40, fillG: 0.5 },
  { slug: "king-size", name: "King Size", lengthMm: 109, tipMm: 20, fillG: 1.3, href: "/cones/109mm" },
  { slug: "king-size-de-luxe", name: "King Size de Luxe", lengthMm: 109, tipMm: 26, fillG: 1.1, href: "/cones/109mm" },
  { slug: "king-size-retail", name: "King Size (retail packs)", lengthMm: 109, tipMm: 30, fillG: 0.9 },
  { slug: "bomb-mini", name: "Bomb Mini", lengthMm: 109, tipMm: 30, fillG: 1.5 },
  { slug: "bomb", name: "Bomb", lengthMm: 122, tipMm: 30, fillG: 2.5 },
  { slug: "party", name: "Party", lengthMm: 140, tipMm: 26, fillG: 1.8, href: "/cones/140mm" },
  { slug: "party-retail", name: "Party (retail packs)", lengthMm: 140, tipMm: 43, fillG: 1.8 },
  { slug: "bomb-party", name: "Bomb Party", lengthMm: 149, tipMm: 36, fillG: 4.0 },
  { slug: "super-sized", name: "Super Sized", lengthMm: 180, tipMm: 58, fillG: 3.8 },
  { slug: "super-sized-40", name: "Super Sized 40", lengthMm: 180, tipMm: 40, fillG: 2.5 },
  { slug: "giga", name: "Giga", lengthMm: 280, tipMm: 88, fillG: 13.2 },
];

export function formatFill(fillG: number | null): string {
  return fillG === null ? "[g]" : `${fillG.toLocaleString("en-US", { minimumFractionDigits: 1 })} g`;
}

export type Paper = {
  slug: string;
  name: string;
  color: string;
  group: "base" | "coloured";
  description: string;
};

export const papers: Paper[] = [
  { slug: "original", name: "Original", color: "#FFFFFF", group: "base", description: "White, bleached cigarette paper. The classic." },
  { slug: "natural", name: "Natural", color: "#C8A27A", group: "base", description: "Brown, unbleached paper." },
  { slug: "hemp", name: "Bio Organic Hemp", color: "#B9C49A", group: "base", description: "Hemp paper in every size." },
  { slug: "pink-blush", name: "Pink Blush", color: "#F4B8CF", group: "coloured", description: "Coloured paper in soft pink. Coloured, not flavoured." },
  { slug: "blue-breeze", name: "Blue Breeze", color: "#A9D2F0", group: "coloured", description: "Coloured paper in light blue. Coloured, not flavoured." },
  { slug: "green-glow", name: "Green Glow", color: "#B5E3B0", group: "coloured", description: "Coloured paper in light green. Coloured, not flavoured." },
];

export type Strain = { slug: string; name: string; code: string };

/** 26 Drucke auf King Size de Luxe, Bilder unter public/images/strains/<slug>.png */
export const strains: Strain[] = [
  { slug: "haze", name: "Haze", code: "030-0001" },
  { slug: "mix", name: "Mix", code: "030-0002" },
  { slug: "ketama", name: "Ketama", code: "030-0004" },
  { slug: "maroc", name: "Maroc", code: "030-0005" },
  { slug: "polm", name: "Polm", code: "030-0007" },
  { slug: "weed", name: "Weed", code: "030-0010" },
  { slug: "thai", name: "Thai", code: "030-0011" },
  { slug: "stuff", name: "Stuff", code: "030-0012" },
  { slug: "white-widow", name: "White Widow", code: "030-0013" },
  { slug: "super-skunk", name: "Super Skunk", code: "030-0015" },
  { slug: "shiva", name: "Shiva", code: "030-0016" },
  { slug: "stoney", name: "Stoney", code: "030-0019" },
  { slug: "crystal", name: "Crystal", code: "030-0020" },
  { slug: "hasj", name: "Hasj", code: "030-0023" },
  { slug: "amnesia", name: "Amnesia", code: "030-0024" },
  { slug: "bubble-gum", name: "Bubble Gum", code: "030-0027" },
  { slug: "power-plant", name: "Power Plant", code: "030-0030" },
  { slug: "kush", name: "Kush", code: "030-0031" },
  { slug: "star-yellow", name: "Star Yellow", code: "030-0080" },
  { slug: "star-red", name: "Star Red", code: "030-0081" },
  { slug: "star-blue", name: "Star Blue", code: "030-0082" },
  { slug: "star-green", name: "Star Green", code: "030-0083" },
  { slug: "star-black", name: "Star Black", code: "030-0084" },
  { slug: "star-brown", name: "Star Brown", code: "030-0085" },
  { slug: "star-dark-green", name: "Star Dark Green", code: "030-0086" },
  { slug: "star-gold", name: "Star Gold", code: "030-0087" },
];

export const strainImage = (s: Strain) => `/images/strains/${s.slug}.png`;

/** Sortennamen ohne die Sterne-Drucke */
export const strainNames = strains.filter((s) => !s.name.startsWith("Star ")).map((s) => s.name);

export const strainPrint = {
  format: "King Size de Luxe",
  perBox: 800,
  priceEur: 49.95,
  starColours: strains.length - strainNames.length,
};

export type PriceRow = {
  size: string;
  /** Länge / Filter in mm */
  dims: string;
  perBox: string;
  original: number | null;
  natural: number | null;
  hemp: number | null;
};

/** Bulk-Listenpreise 2026 pro Box, ohne MwSt. und Versand */
export const bulkPrices: PriceRow[] = [
  { size: "Singles", dims: "70/26", perBox: "1,000", original: 44.1, natural: 49.3, hemp: 53.7 },
  { size: "Small 1¼", dims: "84/26", perBox: "900", original: 42.75, natural: 44.45, hemp: 52.95 },
  { size: "Small", dims: "98/20", perBox: "1,000", original: 47.5, natural: 49.3, hemp: 57.75 },
  { size: "Small de Luxe", dims: "98/26", perBox: "800", original: 42.75, natural: 44.45, hemp: 52.95 },
  { size: "King Size", dims: "109/20", perBox: "1,000", original: 47.5, natural: 49.3, hemp: 57.75 },
  { size: "King Size de Luxe", dims: "109/26", perBox: "800", original: 42.75, natural: 44.45, hemp: 52.95 },
  { size: "Reefer (spiral)", dims: "109/40", perBox: "500", original: 42.75, natural: 44.45, hemp: 52.95 },
  { size: "Party", dims: "140/26", perBox: "700", original: 43.9, natural: 47.05, hemp: 52.95 },
  { size: "Super Sized", dims: "180/58", perBox: "192", original: 53.0, natural: 55.35, hemp: 63.95 },
  { size: "Giga", dims: "280/88", perBox: "36", original: 35.95, natural: 37.0, hemp: 37.95 },
];

export function formatEur(value: number | null): string {
  return value === null
    ? "[€]"
    : new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(value);
}
