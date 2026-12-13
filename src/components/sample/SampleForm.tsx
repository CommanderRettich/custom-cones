"use client";

import { useActionState } from "react";
import { requestSamplePack, type SampleFormState } from "@/app/actions/sample";
import { samplePaperOptions, sampleSizeOptions, stageOptions } from "@/data/sample";
import { useSampleSelection } from "@/lib/sample-store";
import { cn } from "@/lib/utils";

const initialState: SampleFormState = {};

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label} <span aria-hidden className="text-red-600">*</span>
      </label>
      <div className="mt-1">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClass = (hasError: boolean) =>
  cn(
    "w-full rounded-[10px] border bg-white px-3.5 py-3 text-base outline-none focus:border-ink focus:ring-2 focus:ring-brand",
    hasError ? "border-red-500" : "border-[#ccc]",
  );

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function summary(papers: string[], sizes: string[], strains: string[]): string {
  const paperLabels = samplePaperOptions.filter((o) => papers.includes(o.value)).map((o) => o.label);
  const sizeLabels = sampleSizeOptions.filter((o) => sizes.includes(o.value)).map((o) => o.label);
  const p = paperLabels.length ? joinList(paperLabels) : "No paper picked yet";
  const s = sizeLabels.length ? joinList(sizeLabels) : "no size yet";
  const t = strains.length ? ` Strain prints: ${strains.join(", ")}.` : "";
  return `${p} in ${s}. Free, shipping included.${t}`;
}

export function SampleForm() {
  const [state, formAction, pending] = useActionState(requestSamplePack, initialState);
  const selection = useSampleSelection();
  const e = state.errors ?? {};
  const v = state.values ?? {};

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <p className="font-display text-2xl font-extrabold">Your sample pack</p>
      <p aria-live="polite" className="rounded-xl bg-mist p-3.5 text-sm leading-relaxed">
        {summary(selection.papers, selection.sizes, selection.strains)}
      </p>
      {selection.papers.map((v) => (
        <input key={`p-${v}`} type="hidden" name="papers" value={v} />
      ))}
      {selection.sizes.map((v) => (
        <input key={`s-${v}`} type="hidden" name="sizes" value={v} />
      ))}
      {selection.strains.map((v) => (
        <input key={`t-${v}`} type="hidden" name="strains" value={v} />
      ))}
      <div aria-hidden className="hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <Field id="company" label="Company" error={e.company}>
        <input id="company" name="company" type="text" required autoComplete="organization" defaultValue={v.company} placeholder="Your brand or shop"
          aria-invalid={Boolean(e.company)} aria-describedby={e.company ? "company-error" : undefined}
          className={inputClass(Boolean(e.company))} />
      </Field>
      <Field id="email" label="Email" error={e.email}>
        <input id="email" name="email" type="email" required autoComplete="email" defaultValue={v.email} placeholder="you@company.com"
          aria-invalid={Boolean(e.email)} aria-describedby={e.email ? "email-error" : undefined}
          className={inputClass(Boolean(e.email))} />
      </Field>
      <Field id="address" label="Delivery address" error={e.address}>
        <textarea id="address" name="address" rows={2} required autoComplete="street-address" defaultValue={v.address} placeholder="Street, postcode, city, country"
          aria-invalid={Boolean(e.address)} aria-describedby={e.address ? "address-error" : undefined}
          className={inputClass(Boolean(e.address))} />
      </Field>
      <Field id="stage" label="Order volume" error={e.stage}>
        <select key={v.stage ?? "empty"} id="stage" name="stage" required defaultValue={v.stage ?? ""}
          aria-invalid={Boolean(e.stage)} aria-describedby={e.stage ? "stage-error" : undefined}
          className={inputClass(Boolean(e.stage))}>
          <option value="" disabled>Please choose</option>
          {stageOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </Field>

      {state.message ? (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{state.message}</p>
      ) : null}

      <button type="submit" disabled={pending}
        className="w-full rounded-full bg-ink px-6 py-4 font-bold text-white hover:bg-ink/85 disabled:opacity-60">
        {pending ? "Sending…" : "Order free sample pack"}
      </button>
    </form>
  );
}
