import { company } from "@/data/site";

// Zentrale Firmendaten für Impressum und Datenschutz (MAX-7496).
// Betreiber ist vorerst die WeTrack GmbH (Freigabe Falk, 13.12.2026), Daten wie im
// Impressum von cones.life. Die Seiten /imprint und /privacy lesen ausschließlich aus dieser Datei.
// Werte in eckigen Klammern wären Platzhalter und werden auf den Seiten markiert.
export const legal = {
  name: company.legalName,
  legalForm: "Limited liability company (GmbH) under German law",
  street: "Schmelztalstraße 2a",
  postalCode: "53604",
  city: "Bad Honnef",
  country: "Germany",
  managingDirector: "Falk Patrick Altenhöfer",
  contentResponsible: "Falk Patrick Altenhöfer",
  phone: "+49 1782469278",
  email: "info@cannabis-arzt.de",
  registerCourt: "Amtsgericht Stuttgart (Local Court of Stuttgart)",
  registerNumber: "HRB 752298",
  vatId: "VAT ID pending",
  privacyUpdated: "December 2026",
} as const;

/** true, solange ein Wert noch ein Platzhalter der Form [ABC] ist */
export function isPlaceholder(value: string): boolean {
  return /^\[[A-ZÄÖÜ\- ]+\]$/.test(value);
}
