"use client";

import { useActionState } from "react";
import { requestSamplePack, type SampleFormState } from "@/app/actions/sample";
import { stageOptions } from "@/data/sample";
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
    "w-full rounded-lg border bg-white px-3 py-2.5 text-base outline-none focus:ring-2 focus:ring-brand",
    hasError ? "border-red-500" : "border-ink/20",
  );

export function SampleForm() {
  const [state, formAction, pending] = useActionState(requestSamplePack, initialState);
  const selection = useSampleSelection();
  const e = state.errors ?? {};
  const v = state.values ?? {};

  return (
    <form action={formAction} className="space-y-4" noValidate>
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
        <input id="company" name="company" type="text" required autoComplete="organization" defaultValue={v.company}
          aria-invalid={Boolean(e.company)} aria-describedby={e.company ? "company-error" : undefined}
          className={inputClass(Boolean(e.company))} />
      </Field>
      <Field id="email" label="Email" error={e.email}>
        <input id="email" name="email" type="email" required autoComplete="email" defaultValue={v.email}
          aria-invalid={Boolean(e.email)} aria-describedby={e.email ? "email-error" : undefined}
          className={inputClass(Boolean(e.email))} />
      </Field>
      <Field id="address" label="Delivery address" error={e.address}>
        <textarea id="address" name="address" rows={3} required autoComplete="street-address" defaultValue={v.address}
          aria-invalid={Boolean(e.address)} aria-describedby={e.address ? "address-error" : undefined}
          className={inputClass(Boolean(e.address))} />
      </Field>
      <Field id="stage" label="New or already selling? Volume per month" error={e.stage}>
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
        className="w-full rounded-full bg-brand px-6 py-3.5 font-display text-lg font-bold text-ink hover:brightness-95 disabled:opacity-60">
        {pending ? "Sending…" : "Send me the free sample pack"}
      </button>
      <p className="text-center text-sm text-ink/60">Free, shipping included. We ship within 2 working days.</p>
    </form>
  );
}
