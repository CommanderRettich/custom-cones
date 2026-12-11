"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { requestConfiguration, type ConfigFormState } from "@/app/actions/configurator";
import { ConeDrawing } from "@/components/ConeDrawing";
import { filterOptions, lengthOptions, packagingOptions, paperOptions, printOptions } from "@/data/configurator";
import { stageOptions } from "@/data/sample";
import { cn } from "@/lib/utils";

const initialState: ConfigFormState = {};

function Choice({ pressed, onClick, children, disabled }: { pressed: boolean; onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} disabled={disabled}
      className={cn("flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40",
        pressed ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink/50")}>
      {children}
    </button>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-ink/10 pt-6">
      <legend className="font-display text-lg font-bold">{n}. {title}</legend>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

export function Configurator() {
  const [length, setLength] = useState("109");
  const [format, setFormat] = useState("king-size");
  const [paper, setPaper] = useState("original");
  const [print, setPrint] = useState<string>("none");
  const [packaging, setPackaging] = useState<string>("bulk-box");
  const [state, formAction, pending] = useActionState(requestConfiguration, initialState);

  const formats = filterOptions(length);
  const chosen = formats.find((f) => f.slug === format) ?? formats[0];
  const paperChoice = paperOptions.find((p) => p.value === paper);
  const strainAllowed = chosen?.slug === "king-size-de-luxe";
  const e = state.errors ?? {};
  const v = state.values ?? {};

  function chooseLength(value: string) {
    setLength(value);
    const first = filterOptions(value)[0];
    if (first) setFormat(first.slug);
    if (first?.slug !== "king-size-de-luxe" && print === "strain") setPrint("none");
  }

  function chooseFormat(slug: string) {
    setFormat(slug);
    if (slug !== "king-size-de-luxe" && print === "strain") setPrint("none");
  }

  const summary: [string, string][] = [
    ["Format", chosen ? `${chosen.name}, ${chosen.lengthMm} mm` : ""],
    ["Filter tip", chosen?.tipMm ? `${chosen.tipMm} mm` : "[mm]"],
    ["Paper", paperChoice?.label ?? ""],
    ["Print", printOptions.find((p) => p.value === print)?.label ?? ""],
    ["Packaging", packagingOptions.find((p) => p.value === packaging)?.label ?? ""],
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-6">
        <Step n={1} title="Size">
          {lengthOptions.map((l) => (
            <Choice key={l.value} pressed={length === l.value} onClick={() => chooseLength(l.value)}>{l.label}</Choice>
          ))}
        </Step>
        <Step n={2} title="Paper">
          {paperOptions.map((p) => (
            <Choice key={p.value} pressed={paper === p.value} onClick={() => setPaper(p.value)}>
              <span aria-hidden className="h-3.5 w-3.5 rounded-full border border-ink/20" style={{ backgroundColor: p.color }} />
              {p.label}
            </Choice>
          ))}
        </Step>
        <Step n={3} title="Filter tip">
          {formats.map((f) => (
            <Choice key={f.slug} pressed={chosen?.slug === f.slug} onClick={() => chooseFormat(f.slug)}>
              {f.tipMm ? `${f.tipMm} mm` : "[mm]"} ({f.name})
            </Choice>
          ))}
        </Step>
        <Step n={4} title="Print">
          {printOptions.map((p) => (
            <Choice key={p.value} pressed={print === p.value} disabled={p.value === "strain" && !strainAllowed} onClick={() => setPrint(p.value)}>
              {p.label}
            </Choice>
          ))}
          <p className="w-full text-sm text-ink/60">{printOptions.find((p) => p.value === print)?.note}</p>
          {print === "logo-tip" ? (
            <p className="w-full text-sm"><Link href="/proof-generator" className="font-semibold underline">See your logo on the filter in the proof generator</Link></p>
          ) : null}
        </Step>
        <Step n={5} title="Packaging">
          {packagingOptions.map((p) => (
            <Choice key={p.value} pressed={packaging === p.value} onClick={() => setPackaging(p.value)}>{p.label}</Choice>
          ))}
        </Step>
      </div>

      <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl border border-ink/10 bg-white p-5">
          {chosen ? (
            <ConeDrawing lengthMm={chosen.lengthMm} tipMm={chosen.tipMm} paperColor={paperChoice?.color} title={`${chosen.name} in ${paperChoice?.label ?? ""} paper`} className="h-16 w-full" />
          ) : null}
          <dl className="mt-4 space-y-1 text-sm">
            {summary.map(([k, val]) => (
              <div key={k} className="flex justify-between gap-3"><dt className="text-ink/60">{k}</dt><dd className="text-right font-semibold">{val}</dd></div>
            ))}
          </dl>
        </div>

        <form action={formAction} noValidate className="space-y-4 rounded-2xl bg-neutral-50 p-5">
          <h2 className="text-xl font-extrabold">Request an offer</h2>
          <input type="hidden" name="format" value={chosen?.slug ?? ""} />
          <input type="hidden" name="paper" value={paper} />
          <input type="hidden" name="print" value={print} />
          <input type="hidden" name="packaging" value={packaging} />
          <div aria-hidden className="hidden"><input name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></div>
          {([["company", "Company", "text", "organization"], ["email", "Email", "email", "email"]] as const).map(([name, label, type, auto]) => (
            <div key={name}>
              <label htmlFor={`cfg-${name}`} className="block text-sm font-semibold">{label} <span aria-hidden className="text-red-600">*</span></label>
              <input id={`cfg-${name}`} name={name} type={type} required autoComplete={auto} defaultValue={v[name]}
                aria-invalid={Boolean(e[name])} aria-describedby={e[name] ? `cfg-${name}-error` : undefined}
                className={cn("mt-1 w-full rounded-lg border bg-white px-3 py-2.5", e[name] ? "border-red-500" : "border-ink/20")} />
              {e[name] ? <p id={`cfg-${name}-error`} className="mt-1 text-sm text-red-600">{e[name]}</p> : null}
            </div>
          ))}
          <div>
            <label htmlFor="cfg-stage" className="block text-sm font-semibold">New or already selling, volume per month <span aria-hidden className="text-red-600">*</span></label>
            <select key={v.stage ?? ""} id="cfg-stage" name="stage" required defaultValue={v.stage ?? ""}
              aria-invalid={Boolean(e.stage)} aria-describedby={e.stage ? "cfg-stage-error" : undefined}
              className={cn("mt-1 w-full rounded-lg border bg-white px-3 py-2.5", e.stage ? "border-red-500" : "border-ink/20")}>
              <option value="" disabled>Please choose</option>
              {stageOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            {e.stage ? <p id="cfg-stage-error" className="mt-1 text-sm text-red-600">{e.stage}</p> : null}
          </div>
          {state.message ? <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{state.message}</p> : null}
          <button type="submit" disabled={pending} className="w-full rounded-full bg-ink px-6 py-3 font-display font-bold text-white hover:bg-ink/90 disabled:opacity-60">
            {pending ? "Sending…" : "Request an offer"}
          </button>
          <p className="text-center text-sm">or <Link href="/samples" className="font-semibold underline">get the free sample pack first</Link></p>
        </form>
      </aside>
    </div>
  );
}
