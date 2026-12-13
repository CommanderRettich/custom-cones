// SEO-Unterseiten, Welle 1 (MAX-7448). Zweige und URLs nach dem Bauauftrag, Abschnitt
// "SEO-Unterseiten nach Suchbegriffen". Texte sind Entwurf: belegt sind nur Werte aus
// catalog.ts. Die ausführlichen Texte (800 bis 2.000 Wörter) kommen aus Falks Sitemap v2;
// bis dahin stehen neue Seiten auf noindex. Seiten, die eine bisher indexierte Route oder
// deren Redirect-Ziel ersetzen, bleiben indexierbar, damit bestehende Suchtreffer nicht wegfallen.
import { bulkPrices, formatEur, formatFill, papers, sizes, strainNames, strainPrint, type Size } from "@/data/catalog";
import type { Faq } from "@/data/faq";

export type SeoPageData = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  /** Strichzeichnungen der Formate, die auf der Seite gezeigt werden */
  drawSizes?: string[];
  spec?: { head: string[]; rows: string[][] };
  sections: { h2: string; body: string[] }[];
  faqs: Faq[];
  related: { href: string; label: string }[];
  /** Product-Schema nur mit belegtem Preis (Plan-Review: kein Offer ohne Preis) */
  product?: { name: string; sku?: string; material: string; priceEur: number; properties: [string, string][] };
  indexable: boolean;
};

function size(slug: string): Size {
  const s = sizes.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unbekanntes Format: ${slug}`);
  return s;
}

function sizeRows(slugs: string[]): string[][] {
  const list = slugs.map(size);
  return [
    ["Format", ...list.map((s) => s.name)],
    ["Total length", ...list.map((s) => `${s.lengthMm} mm`)],
    ["Filter tip", ...list.map((s) => (s.tipMm ? `${s.tipMm} mm` : "[mm]"))],
    ["Fill", ...list.map((s) => formatFill(s.fillG))],
    ["Papers", ...list.map(() => "Original, Natural, Hemp")],
  ];
}

function sizeSpec(slugs: string[]) {
  const rows = sizeRows(slugs);
  return { head: ["Specification", ...rows[0].slice(1)], rows: rows.slice(1) };
}

const kingBox = bulkPrices.find((r) => r.size === "King Size");

const sampleLink = { href: "/samples", label: "Free sample pack" };
const proofLink = { href: "/proof-generator", label: "Proof generator" };

const sampleFaq: Faq = {
  question: "Can I try the cones before I order?",
  answer: "Yes. The sample pack is free, shipping included. You pick papers and sizes yourself, and we ship within 2 working days.",
};
const moqFaq: Faq = {
  question: "Is there a minimum order?",
  answer: "No minimum order on stock items. You can start with a single box.",
};

export const seoPages: SeoPageData[] = [
  {
    path: "cones/109mm",
    title: "King Size cones 109 mm in bulk",
    description: "King Size pre-rolled cones, 109 mm, with 20 mm or 26 mm filter tip. Original, Natural and Hemp paper. No minimum order, free sample pack.",
    eyebrow: "Cones by length",
    h1: "King Size cones, 109 mm",
    intro: [
      "The 109 mm King Size is the format most pre-roll brands start with. We make it with two filter lengths: the standard 20 mm tip, packed 1,000 per box, and the de Luxe 26 mm tip, packed 800 per box.",
      "Both run on common cone filling machines and come in Original white, Natural brown and Bio Organic Hemp paper.",
    ],
    drawSizes: ["king-size", "king-size-de-luxe", "reefer"],
    spec: sizeSpec(["king-size", "king-size-de-luxe", "reefer"]),
    sections: [
      {
        h2: "Standard or de Luxe?",
        body: [
          "The 26 mm de Luxe tip gives a longer, firmer grip and is the base for our strain printed cones. The 20 mm standard tip leaves more room for filling and fits 1,000 cones in a box.",
          "The Reefer uses the same 109 mm length with a 40 mm tip for a slimmer burn area.",
        ],
      },
    ],
    faqs: [
      { question: "How many King Size cones are in a box?", answer: "1,000 with the 20 mm standard tip, 800 with the 26 mm de Luxe tip." },
      moqFaq,
      sampleFaq,
    ],
    related: [{ href: "/cones/84mm", label: "Small 1¼, 84 mm" }, { href: "/compare/109mm-vs-84mm", label: "109 mm vs 84 mm" }, { href: "/bulk-cones/1000", label: "1,000 cones per box" }, sampleLink],
    product: kingBox?.original
      ? {
          name: "King Size cones 109 mm, Original, 1,000 per box",
          sku: "010-0001",
          material: "White rolling paper",
          priceEur: kingBox.original,
          properties: [["Length", "109 mm"], ["Filter tip", "20 mm"], ["Pieces per box", "1,000"]],
        }
      : undefined,
    indexable: true,
  },
  {
    path: "cones/84mm",
    title: "Small 1¼ cones 84 mm in bulk",
    description: "Small 1¼ pre-rolled cones, 84 mm with 26 mm filter tip, 900 per box. Original, Natural and Hemp paper. Free sample pack.",
    eyebrow: "Cones by length",
    h1: "Small 1¼ cones, 84 mm",
    intro: [
      "The 84 mm Small 1¼ is the compact format for half-gram pre-rolls and multi-packs. It has a 26 mm filter tip and comes 900 to a box.",
    ],
    drawSizes: ["singles", "small"],
    spec: sizeSpec(["singles", "small"]),
    sections: [
      {
        h2: "Where the small format fits",
        body: ["Brands use the 84 mm cone for multi-packs, tasting sets and smaller portions. The 70 mm Singles go one step smaller."],
      },
    ],
    faqs: [{ question: "How many 84 mm cones are in a box?", answer: "900 cones per box." }, moqFaq, sampleFaq],
    related: [{ href: "/cones/109mm", label: "King Size, 109 mm" }, { href: "/compare/109mm-vs-84mm", label: "109 mm vs 84 mm" }, sampleLink],
    indexable: true,
  },
  {
    path: "cones/140mm",
    title: "Party cones 140 mm in bulk",
    description: "Party cones, 140 mm, and the large formats up to the 280 mm Giga. Original, Natural and Hemp paper. Free sample pack.",
    eyebrow: "Cones by length",
    h1: "Party cones, 140 mm and larger",
    intro: [
      "Beyond King Size we make the Bomb at 122 mm, the Party at 140 mm, the Super Sized at 180 mm and the Giga at 280 mm, which holds 13.2 g.",
    ],
    drawSizes: ["bomb", "party", "super-sized", "giga"],
    spec: sizeSpec(["bomb", "party", "super-sized", "giga"]),
    sections: [],
    faqs: [{ question: "What is the largest cone you make?", answer: "The Giga: 280 mm long with an 88 mm filter tip, for 13.2 g." }, moqFaq, sampleFaq],
    related: [{ href: "/cones/109mm", label: "King Size, 109 mm" }, sampleLink],
    indexable: false,
  },
  ...papers
    .filter((p) => p.group === "base")
    .map((p): SeoPageData => {
      const path = { original: "cones/white", natural: "cones/natural-brown", hemp: "cones/hemp" }[p.slug] ?? `cones/${p.slug}`;
      const label = { original: "White", natural: "Natural brown", hemp: "Hemp" }[p.slug] ?? p.name;
      const price = kingBox ? { original: kingBox.original, natural: kingBox.natural, hemp: kingBox.hemp }[p.slug] ?? null : null;
      return {
        path,
        title: `${label} cones in bulk`,
        description: `${label} pre-rolled cones (${p.name}) in every size from 70 mm to 280 mm. No minimum order, free sample pack.`,
        eyebrow: "Cones by paper",
        h1: `${label} cones`,
        intro: [`${p.name}: ${p.description} Available in all standard sizes.`],
        drawSizes: ["small", "king-size", "party"],
        spec: {
          head: ["Size", "Per box", `Price per box (${p.name})`],
          rows: bulkPrices.map((r) => [`${r.size} (${r.dims})`, r.perBox, formatEur(r[p.slug as "original" | "natural" | "hemp"])]),
        },
        sections: [],
        faqs: [
          { question: `Which sizes come in ${label.toLowerCase()} paper?`, answer: "All standard sizes from Singles to Giga." },
          moqFaq,
          sampleFaq,
        ],
        related: [{ href: "/compare/white-vs-brown", label: "White vs brown paper" }, { href: "/cones/colored", label: "Coloured cones" }, sampleLink],
        product: price
          ? {
              name: `King Size cones 109 mm, ${p.name}, 1,000 per box`,
              material: p.name,
              priceEur: price,
              properties: [["Length", "109 mm"], ["Paper", p.name], ["Pieces per box", "1,000"]],
            }
          : undefined,
        indexable: false,
      };
    }),
  {
    path: "cones/strain-printed",
    title: "Strain printed cones",
    description: `Cones with the strain name printed on the paper: ${strainNames.length} names plus stars in ${strainPrint.starColours} colours on King Size de Luxe.`,
    eyebrow: "Printed & coloured",
    h1: "Strain printed cones",
    intro: [
      `Each cone carries its strain name, so customers see what is inside. Printed on King Size de Luxe, ${strainPrint.perBox} per box, ${formatEur(strainPrint.priceEur)} per box.`,
    ],
    drawSizes: ["king-size-de-luxe"],
    spec: { head: ["Specification", "Value"], rows: [["Format", strainPrint.format], ["Per box", String(strainPrint.perBox)], ["Price per box", formatEur(strainPrint.priceEur)], ["Names", strainNames.join(", ")], ["Stars", `★★★ in ${strainPrint.starColours} colours`]] },
    sections: [],
    faqs: [{ question: "Can I mix strain names in one order?", answer: "Pick the names you want in the sample pack first. We confirm the mix with your order." }, sampleFaq],
    related: [{ href: "/#papers", label: "All papers and prints" }, sampleLink],
    indexable: false,
  },
  {
    path: "cones/colored",
    title: "Coloured cones",
    description: "Coloured pre-rolled cones in Pink Blush, Blue Breeze and Green Glow. Free sample pack.",
    eyebrow: "Printed & coloured",
    h1: "Coloured cones",
    intro: ["Coloured paper makes a pre-roll stand out on the shelf. Three colours are in the range today."],
    spec: { head: ["Colour", "Description"], rows: papers.filter((p) => p.group === "coloured").map((p) => [p.name, p.description]) },
    sections: [],
    faqs: [{ question: "Which sizes come in coloured paper?", answer: "[Sizes per colour from the product list]" }, sampleFaq],
    related: [{ href: "/cones/strain-printed", label: "Strain printed cones" }, sampleLink],
    indexable: false,
  },
  {
    path: "bulk-cones",
    title: "Bulk pre-rolled cones, wholesale from the manufacturer",
    description: "Bulk pre-rolled cones from the manufacturer in Rotterdam. List prices per box, no minimum order on stock items, 2 to 5 days delivery in the EU.",
    eyebrow: "Bulk",
    h1: "Bulk cones from the manufacturer",
    intro: [
      "We have made pre-rolled cones in Rotterdam since 1994. Stock items ship without a minimum order, in 2 to 5 days across the EU. Partner prices for resellers and distributors on request.",
    ],
    spec: { head: ["Size", "Per box", "Original", "Natural", "Hemp"], rows: bulkPrices.map((r) => [`${r.size} (${r.dims})`, r.perBox, formatEur(r.original), formatEur(r.natural), formatEur(r.hemp)]) },
    sections: [],
    faqs: [moqFaq, { question: "How fast do you deliver?", answer: "2 to 5 days within the EU for stock items." }, sampleFaq],
    related: [{ href: "/bulk-cones/1000", label: "1,000 cones per box" }, { href: "/custom-cones", label: "Custom cones" }, sampleLink],
    indexable: false,
  },
  {
    path: "bulk-cones/1000",
    title: "1,000 King Size cones per box",
    description: "1,000 King Size cones per box, 109 mm with 20 mm tip. List prices for Original, Natural and Hemp.",
    eyebrow: "Bulk",
    h1: "1,000 cones per box",
    intro: ["The King Size box holds 1,000 cones, 109 mm with a 20 mm filter tip."],
    drawSizes: ["king-size"],
    spec: kingBox
      ? { head: ["Paper", "Price per box"], rows: [["Original", formatEur(kingBox.original)], ["Natural", formatEur(kingBox.natural)], ["Hemp", formatEur(kingBox.hemp)]] }
      : undefined,
    sections: [],
    faqs: [moqFaq, sampleFaq],
    related: [{ href: "/cones/109mm", label: "King Size, 109 mm" }, { href: "/bulk-cones", label: "All bulk prices" }, sampleLink],
    indexable: false,
  },
  {
    path: "custom-cones",
    title: "Custom cones with your logo",
    description: "Custom pre-rolled cones: your logo on the filter tip, your paper, your packaging. 6 weeks from approval. Try the proof generator.",
    eyebrow: "Custom branding",
    h1: "Custom cones with your brand",
    intro: [
      "We print your logo or brand name on the filter tip and pack the cones in your packaging. Production takes 6 weeks from proof approval.",
      "Upload your logo in the proof generator to see it on the filter and download the proof as PDF.",
    ],
    sections: [],
    faqs: [
      { question: "How long does custom production take?", answer: "6 weeks from your approval of the proof." },
      { question: "Which colours can you print?", answer: "We match your logo colours to Pantone. Our designers confirm the exact colours before printing." },
      sampleFaq,
    ],
    related: [proofLink, { href: "/whitelabel", label: "White label cones" }, { href: "/configurator", label: "Configurator" }],
    indexable: false,
  },
  {
    path: "whitelabel",
    title: "White label cones",
    description: "White label and private label pre-rolled cones from the manufacturer. Your brand on cones and packaging, 6 weeks from approval.",
    eyebrow: "White label",
    h1: "White label cones",
    intro: ["Sell cones under your own name. We produce, you put your brand on the cone and the packaging."],
    sections: [],
    faqs: [{ question: "How long does production take?", answer: "6 weeks from your approval of the proof." }, sampleFaq],
    related: [{ href: "/custom-cones", label: "Custom cones" }, proofLink, sampleLink],
    indexable: true,
  },
  {
    path: "compare/109mm-vs-84mm",
    title: "109 mm vs 84 mm cones",
    description: "King Size 109 mm against Small 1¼ 84 mm: length, filter tip, fill and pieces per box side by side.",
    eyebrow: "Compare",
    h1: "109 mm vs 84 mm cones",
    intro: ["King Size or Small 1¼? The table puts both side by side. The sample pack has both, so you can decide with the cones in hand."],
    drawSizes: ["small", "king-size"],
    spec: sizeSpec(["king-size", "small"]),
    sections: [],
    faqs: [sampleFaq],
    related: [{ href: "/cones/109mm", label: "King Size, 109 mm" }, { href: "/cones/84mm", label: "Small 1¼, 84 mm" }, sampleLink],
    indexable: true,
  },
  {
    path: "compare/white-vs-brown",
    title: "White vs brown cones",
    description: "Original white, Natural brown and Bio Organic Hemp paper compared, with list prices per box.",
    eyebrow: "Compare",
    h1: "White vs brown cones",
    intro: ["Three base papers, three looks. The sample pack has all of them."],
    spec: {
      head: ["Paper", "Description", "King Size, 1,000 per box"],
      rows: papers.filter((p) => p.group === "base").map((p) => [p.name, p.description, formatEur(kingBox ? kingBox[p.slug as "original" | "natural" | "hemp"] : null)]),
    },
    sections: [],
    faqs: [sampleFaq],
    related: [{ href: "/cones/white", label: "White cones" }, { href: "/cones/natural-brown", label: "Natural brown cones" }, { href: "/cones/hemp", label: "Hemp cones" }],
    indexable: true,
  },
  {
    path: "markets/germany",
    title: "Cones for Germany",
    description: "Pre-rolled cones for German shops and producers, from Rotterdam. 2 to 5 days delivery in the EU.",
    eyebrow: "Markets",
    h1: "Cones for Germany",
    intro: ["We ship from Rotterdam to Germany in 2 to 5 days. No customs inside the EU."],
    sections: [],
    faqs: [moqFaq, sampleFaq],
    related: [{ href: "/bulk-cones", label: "Bulk cones" }, sampleLink],
    indexable: true,
  },
  {
    path: "markets/california",
    title: "Cones for California",
    description: "Pre-rolled cones for California brands, made in Rotterdam since 1994.",
    eyebrow: "Markets",
    h1: "Cones for California",
    intro: ["We supply brands outside the EU on request. Ask us about shipping to California. [Shipping terms USA]"],
    sections: [],
    faqs: [sampleFaq],
    related: [{ href: "/custom-cones", label: "Custom cones" }, sampleLink],
    indexable: true,
  },
];

export function findSeoPage(slug: string[]): SeoPageData | undefined {
  const path = slug.join("/");
  return seoPages.find((p) => p.path === path);
}
