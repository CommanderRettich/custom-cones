import { company } from "@/data/site";

// Zentrale Firmendaten für Impressum und Datenschutz (MAX-7496).
// Werte in eckigen Klammern sind Platzhalter: Falk liefert die Daten nach, Max setzt sie
// nur hier ein. Die Seiten /imprint und /privacy lesen ausschließlich aus dieser Datei.
export const legal = {
  name: company.legalName,
  legalForm: "besloten vennootschap (B.V.) under Dutch law",
  street: "[STRASSE HAUSNUMMER]",
  postalCode: "[POSTLEITZAHL]",
  city: "[ORT]",
  country: "The Netherlands",
  representatives: "[VERTRETUNGSBERECHTIGTE]",
  phone: "[TELEFON]",
  email: "[E-MAIL]",
  kvk: "[KVK-NUMMER]",
  vat: "[BTW-NUMMER]",
  privacyUpdated: "December 2026",
} as const;

/** true, solange ein Wert noch ein Platzhalter der Form [ABC] ist */
export function isPlaceholder(value: string): boolean {
  return /^\[[A-ZÄÖÜ\- ]+\]$/.test(value);
}
