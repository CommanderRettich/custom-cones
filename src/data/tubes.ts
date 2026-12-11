// Tubes aus Falks Board, Bilder unter public/images/tubes/<slug>.jpg.
// x/y: Lage der Tube im Gesamtbild public/images/tubes.jpg (Anteil von Breite und Höhe).
export type Tube = { slug: string; name: string; code: string; color: string; x: number; y: number };

export const tubes: Tube[] = [
  { slug: "purple", name: "Purple", code: "110-0037", color: "#7B3FA0", x: 0.054, y: 0.32 },
  { slug: "pink", name: "Pink", code: "110-0045", color: "#F4A6C6", x: 0.149, y: 0.41 },
  { slug: "red", name: "Red", code: "110-0032", color: "#D7282F", x: 0.216, y: 0.5 },
  { slug: "black", name: "Black", code: "110-0044", color: "#111111", x: 0.306, y: 0.58 },
  { slug: "grey", name: "Grey", code: "110-0043", color: "#8C9196", x: 0.401, y: 0.66 },
  { slug: "clear", name: "Clear", code: "110-0036", color: "#EEF2F4", x: 0.495, y: 0.7 },
  { slug: "orange", name: "Orange", code: "110-0039", color: "#F28C1B", x: 0.577, y: 0.78 },
  { slug: "brown", name: "Brown", code: "110-0035", color: "#6B3A22", x: 0.667, y: 0.8 },
  { slug: "yellow", name: "Yellow", code: "110-0033", color: "#FFD200", x: 0.748, y: 0.84 },
  { slug: "green", name: "Green", code: "110-0034", color: "#2DB34A", x: 0.829, y: 0.84 },
  { slug: "blue", name: "Blue", code: "110-0038", color: "#1E8FE0", x: 0.905, y: 0.84 },
];

export const tubePrices = [
  { tube: "Plastic tube King Size, caps green, yellow, red or blue", lengthMm: 109, perBox: "2,000", priceEur: 172.95 },
  { tube: "Plastic tube Party, incl. caps", lengthMm: 140, perBox: "1,000", priceEur: 175.35 },
  { tube: "J-pack tube, 11 colours", lengthMm: 100, perBox: "1,000", priceEur: 109.45 },
  { tube: "J-pack tube, 11 colours", lengthMm: 112, perBox: "1,000", priceEur: 109.45 },
  { tube: "J-pack tube", lengthMm: 140, perBox: "500", priceEur: 119.95 },
  { tube: "Conical cardboard tube with cork stopper, one colour per box", lengthMm: 110, perBox: "1,600", priceEur: 212.0 },
];
