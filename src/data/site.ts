// Zentrale Angaben zu Firma, Kontakt und Querverweisen.
// TEST_MODE bleibt true, bis Max die Kontaktadressen und Formularziele freigibt (MAX-7448).
export const TEST_MODE = true;

export const company = {
  legalName: "Vandenberg Special Products B.V.",
  city: "Rotterdam",
  country: "NL",
  since: 1994,
};

export const contactEmails = ["sales@mountainhigh.nl", "falk@mountainhigh.nl"] as const;

export const crossLinks = [
  { href: "https://mycones.com", label: "mycones.com", note: "Retail packs for shops" },
  { href: "https://cones.life", label: "cones.life", note: "Find a store" },
  { href: "https://mountainhigh.club", label: "mountainhigh.club", note: "Partnerships" },
] as const;

export const siteUrl = "https://custom-cones.com";
