"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { sizes } from "@/data/catalog";
import { packagingOptions, paperOptions, printOptions } from "@/data/configurator";
import { stageOptions } from "@/data/sample";

export type ConfigField = "company" | "email" | "stage";
export type ConfigFormState = {
  errors?: Partial<Record<ConfigField, string>>;
  message?: string;
  values?: Partial<Record<ConfigField, string>>;
};

const oneOf = (values: readonly string[]) => z.string().refine((v) => values.includes(v));

const schema = z.object({
  company: z.string().trim().min(2, "Please enter your company name.").max(120),
  email: z.email("Please enter a valid email address.").max(200),
  stage: oneOf(stageOptions.map((s) => s.value)),
  format: oneOf(sizes.map((s) => s.slug)),
  paper: oneOf(paperOptions.map((p) => p.value)),
  print: oneOf(printOptions.map((p) => p.value)),
  packaging: oneOf(packagingOptions.map((p) => p.value)),
  website: z.string().max(0),
}).refine((d) => d.print !== "strain" || d.format === "king-size-de-luxe");

export async function requestConfiguration(_prev: ConfigFormState, formData: FormData): Promise<ConfigFormState> {
  const parsed = schema.safeParse({
    company: formData.get("company") ?? "",
    email: formData.get("email") ?? "",
    stage: formData.get("stage") ?? "",
    format: formData.get("format") ?? "",
    paper: formData.get("paper") ?? "",
    print: formData.get("print") ?? "",
    packaging: formData.get("packaging") ?? "",
    website: formData.get("website") ?? "",
  });

  if (!parsed.success) {
    const errors: Partial<Record<ConfigField, string>> = {};
    let other = false;
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "company" || field === "email") errors[field] ??= issue.message;
      else if (field === "stage") errors.stage ??= "Please choose one option.";
      else other = true;
    }
    const values: Partial<Record<ConfigField, string>> = {};
    for (const key of ["company", "email", "stage"] as const) {
      const v = formData.get(key);
      if (typeof v === "string") values[key] = v.slice(0, 200);
    }
    return {
      errors,
      values,
      message: other ? "Please complete every step of the configurator." : "Please check the highlighted fields.",
    };
  }

  // Testmodus (MAX-7448): Anfrage wird nur geprüft, nicht verschickt.
  // Eine Ref je Anfrage: die Danke-Seite zählt die Conversion nur einmal (kein Neuladen, kein Direktaufruf)
  redirect(`/thank-you?type=configurator&ref=${crypto.randomUUID()}`);
}
