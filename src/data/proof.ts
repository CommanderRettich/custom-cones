// Papiere im Proof-Generator (White, Natural, Hemp laut Bauauftrag), Farben aus dem Katalog.
export const proofPapers = [
  { slug: "white", label: "White", color: "#FFFFFF" },
  { slug: "natural", label: "Natural", color: "#C4A882" },
  { slug: "hemp", label: "Hemp", color: "#B9B48A" },
] as const;

export type ProofPaperSlug = (typeof proofPapers)[number]["slug"];

export const LOGO_WIDTH_MM = 10;
export const MAX_LOGO_BYTES = 5 * 1024 * 1024;
export const LOGO_TYPES = ["image/png", "image/jpeg", "image/svg+xml"] as const;
/** Filterlänge, wenn sie für ein Format noch nicht belegt ist */
export const DEFAULT_TIP_MM = 26;
