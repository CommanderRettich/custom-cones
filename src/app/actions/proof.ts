"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { pantoneColors } from "@/data/pantone";
import { BRAND_NAME_MAX, proofPapers, proofSizeSlugs } from "@/data/proof";

export type ProofField = "company" | "email" | "address";
export type ProofFormState = {
  errors?: Partial<Record<ProofField, string>>;
  message?: string;
  values?: Partial<Record<ProofField, string>>;
};

const pantoneNames = new Set(pantoneColors.map((p) => p.name));
const sizeSlugs = new Set<string>(proofSizeSlugs);
const paperSlugs = new Set<string>(proofPapers.map((p) => p.slug));

const schema = z.object({
  company: z.string().trim().min(2, "Please enter your company name.").max(120),
  email: z.email("Please enter a valid email address.").max(200),
  address: z.string().trim().min(10, "Please enter the delivery address for your sample pack.").max(600),
  brandName: z.string().trim().max(BRAND_NAME_MAX),
  paper: z.string().refine((v) => paperSlugs.has(v)),
  size: z.string().refine((v) => sizeSlugs.has(v)),
  colours: z.array(z.string().refine((v) => pantoneNames.has(v))).max(2),
  logoName: z.string().max(200),
  website: z.string().max(0),
});

export async function sendProof(_prev: ProofFormState, formData: FormData): Promise<ProofFormState> {
  const parsed = schema.safeParse({
    company: formData.get("company") ?? "",
    email: formData.get("email") ?? "",
    address: formData.get("address") ?? "",
    brandName: formData.get("brandName") ?? "",
    paper: formData.get("paper") ?? "",
    size: formData.get("size") ?? "",
    colours: formData.getAll("colours"),
    logoName: formData.get("logoName") ?? "",
    website: formData.get("website") ?? "",
  });

  if (!parsed.success) {
    const errors: Partial<Record<ProofField, string>> = {};
    let other = false;
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "company" || field === "email" || field === "address") errors[field] ??= issue.message;
      else other = true;
    }
    const values: Partial<Record<ProofField, string>> = {};
    for (const key of ["company", "email", "address"] as const) {
      const v = formData.get(key);
      if (typeof v === "string") values[key] = v.slice(0, 600);
    }
    return {
      errors,
      values,
      message: other ? "Something in your proof settings is off. Please reload the page and try again." : "Please check the highlighted fields.",
    };
  }

  // Testmodus (MAX-7448): Auswahl und Kontakt werden nur geprüft. Die Übergabe an das CRM
  // samt Logo-Datei kommt erst, wenn CRM und Freigabe stehen. Das Logo bleibt bis dahin im Browser.
  // Eine Ref je Anfrage: die Danke-Seite zählt die Conversion nur einmal (kein Neuladen, kein Direktaufruf)
  redirect(`/thank-you?type=proof&ref=${crypto.randomUUID()}`);
}
