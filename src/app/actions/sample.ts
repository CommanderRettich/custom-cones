"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { strains } from "@/data/catalog";
import { samplePaperOptions, sampleSizeOptions, stageOptions } from "@/data/sample";

export type FieldName = "company" | "email" | "address" | "stage";
export type SampleFormState = {
  errors?: Partial<Record<FieldName, string>>;
  message?: string;
  /** Eingaben zurück an das Formular, damit nach einem Fehler nichts neu getippt werden muss */
  values?: Partial<Record<FieldName, string>>;
};

const paperValues = new Set<string>(samplePaperOptions.map((p) => p.value));
const sizeValues = new Set<string>(sampleSizeOptions.map((s) => s.value));
const strainValues = new Set<string>(strains.map((s) => s.name));
const stageValues = new Set<string>(stageOptions.map((s) => s.value));

const schema = z.object({
  company: z.string().trim().min(2, "Please enter your company name.").max(120),
  email: z.email("Please enter a valid email address.").max(200),
  address: z.string().trim().min(10, "Please enter the full delivery address.").max(600),
  stage: z.string().refine((v) => stageValues.has(v), "Please choose one option."),
  papers: z.array(z.string().refine((v) => paperValues.has(v))).max(paperValues.size),
  sizes: z.array(z.string().refine((v) => sizeValues.has(v))).max(sizeValues.size),
  strains: z.array(z.string().refine((v) => strainValues.has(v))).max(strainValues.size),
  // Honeypot: echte Besucher sehen das Feld nicht und lassen es leer
  website: z.string().max(0),
}).refine((d) => d.papers.length + d.sizes.length + d.strains.length > 0, {
  path: ["selection"],
  message: "Please pick at least one paper, size or strain for your sample pack.",
});

export async function requestSamplePack(_prev: SampleFormState, formData: FormData): Promise<SampleFormState> {
  const parsed = schema.safeParse({
    company: formData.get("company") ?? "",
    email: formData.get("email") ?? "",
    address: formData.get("address") ?? "",
    stage: formData.get("stage") ?? "",
    papers: formData.getAll("papers"),
    sizes: formData.getAll("sizes"),
    strains: formData.getAll("strains"),
    website: formData.get("website") ?? "",
  });

  if (!parsed.success) {
    const errors: Partial<Record<FieldName, string>> = {};
    let selectionError: string | undefined;
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "company" || field === "email" || field === "address" || field === "stage") {
        errors[field] ??= issue.message;
      } else if (field === "selection") {
        selectionError ??= issue.message;
      }
    }
    const values: Partial<Record<FieldName, string>> = {};
    for (const key of ["company", "email", "address", "stage"] as const) {
      const v = formData.get(key);
      if (typeof v === "string") values[key] = v.slice(0, 600);
    }
    // Leeres Musterpaket: die Meldung nennt, was fehlt, statt auf markierte Felder zu verweisen
    const message =
      selectionError && Object.keys(errors).length === 0 ? selectionError : selectionError ? `${selectionError} Please also check the highlighted fields.` : "Please check the highlighted fields.";
    return { errors, message, values };
  }

  // Testmodus (MAX-7448): Die Anfrage wird nur geprüft, nicht verschickt. Mail an
  // sales@ und falk@mountainhigh.nl sowie die CRM-Übergabe kommen erst nach Max' Freigabe.
  // Eine Ref je Anfrage: die Danke-Seite zählt die Conversion nur einmal (kein Neuladen, kein Direktaufruf)
  redirect(`/thank-you?type=sample&ref=${crypto.randomUUID()}`);
}
