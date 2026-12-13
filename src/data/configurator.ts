// Optionen des Konfigurators (MAX-7448, Bauauftrag: Größe, Papier, Filter, Druck, Verpackung).
// Filterlängen und Formate aus catalog.ts; Verpackungsarten aus dem Bauauftrag.
import { papers, sizes, type Size } from "@/data/catalog";

export const lengthOptions = [...new Set(sizes.map((s) => s.lengthMm))].map((lengthMm) => {
  const formats = sizes.filter((s) => s.lengthMm === lengthMm);
  return { value: String(lengthMm), label: `${lengthMm} mm`, formats };
});

/** Filtervarianten je Länge: jedes Format dieser Länge ist eine Wahl (z. B. 109 mm: 20, 26 oder 40 mm). */
export function filterOptions(lengthMm: string): Size[] {
  return lengthOptions.find((l) => l.value === lengthMm)?.formats ?? [];
}

export const paperOptions = papers.map((p) => ({ value: p.slug, label: p.name, color: p.color }));

export const printOptions = [
  { value: "none", label: "No print", note: "Stock cones, ready to ship." },
  { value: "logo-tip", label: "Your logo on the filter tip", note: "6 weeks from proof approval." },
  { value: "strain", label: "Strain name print", note: "On King Size de Luxe only." },
] as const;

export const packagingOptions = [
  { value: "bulk-box", label: "Bulk box" },
  { value: "conical-pack", label: "Conical pack" },
  { value: "blister", label: "Blister" },
  { value: "mini-bulk", label: "Mini bulk" },
  { value: "slidebox", label: "Slidebox" },
  { value: "tubes", label: "Tubes" },
] as const;
