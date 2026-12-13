// Zentrale Angaben zu Firma, Kontakt und Querverweisen.
// TEST_MODE bleibt true, bis Max die Kontaktadressen und Formularziele freigibt (MAX-7448).
export const TEST_MODE = true;

export const company = {
  legalName: "WeTrack GmbH",
  city: "Bad Honnef",
  country: "DE",
};

export const contactEmails = ["sales@mountainhigh.nl", "falk@mountainhigh.nl"] as const;

export const crossLinks = [
  { href: "https://mycones.com", label: "MyCones shop", note: "Retail packs for shops" },
  { href: "https://mountainhigh.club", label: "Distributors", note: "Partnerships" },
  { href: "https://cones.life", label: "Cones.life", note: "Find a store" },
] as const;

export const siteUrl = "https://custom-cones.com";
