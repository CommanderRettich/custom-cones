"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { sendProof, type ProofFormState } from "@/app/actions/proof";
import { ConeDrawing } from "@/components/ConeDrawing";
import { sizes } from "@/data/catalog";
import { BRAND_NAME_MAX, DEFAULT_TIP_MM, fitLogo, LOGO_TYPES, MAX_LOGO_BYTES, proofPapers, type ProofPaperSlug } from "@/data/proof";
import { dominantColors, nearestPantone, rgbToHex, type Rgb } from "@/lib/colors";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { FilterVariant, type Variant } from "./FilterVariant";

type Logo = { url: string; name: string; ratio: number; colours: Rgb[] };

const variants: Variant[] = ["logo", "name", "logo-name"];
const initialState: ProofFormState = {};

async function analyseLogo(file: File): Promise<Logo> {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  await img.decode();
  // SVG ohne feste Maße liefert 0; dann gilt ein Seitenverhältnis von 2:1
  const w = img.naturalWidth || 300;
  const h = img.naturalHeight || 150;
  const scale = Math.min(1, 200 / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w * scale));
  canvas.height = Math.max(1, Math.round(h * scale));
  const ctx = canvas.getContext("2d");
  let colours: Rgb[] = [];
  if (ctx) {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    colours = dominantColors(ctx.getImageData(0, 0, canvas.width, canvas.height).data);
  }
  return { url, name: file.name, ratio: h / w, colours };
}

export function ProofGenerator() {
  const [logo, setLogo] = useState<Logo | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [brandName, setBrandName] = useState("");
  const [paper, setPaper] = useState<ProofPaperSlug>("white");
  const [sizeSlug, setSizeSlug] = useState("king-size");
  const [state, formAction, pending] = useActionState(sendProof, initialState);
  // Zählt Dateiauswahlen, damit eine ältere, langsamere Analyse kein neueres Logo überschreibt
  const selection = useRef(0);

  useEffect(() => {
    return () => {
      if (logo) URL.revokeObjectURL(logo.url);
    };
  }, [logo]);

  const size = sizes.find((s) => s.slug === sizeSlug) ?? sizes[0];
  const tipMm = size.tipMm ?? DEFAULT_TIP_MM;
  const paperColor = proofPapers.find((p) => p.slug === paper)?.color ?? "#FFFFFF";
  const fit = logo ? fitLogo(logo.ratio) : null;
  // Zwei Logofarben können auf dieselbe Pantone-Farbe fallen: nur einmal führen (eindeutige Keys, max. 2 im Formular)
  const pantones = useMemo(() => {
    const seen = new Set<string>();
    return (logo?.colours ?? [])
      .map((c) => ({ rgb: c, pantone: nearestPantone(c) }))
      .filter((p) => (seen.has(p.pantone.name) ? false : (seen.add(p.pantone.name), true)));
  }, [logo]);
  const inkColor = pantones[0]?.pantone.hex ?? "#0F0F0F";
  const today = new Date().toLocaleDateString("en-GB");

  async function onFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    const current = ++selection.current;
    setUploadError(null);
    if (!file) return;
    if (!(LOGO_TYPES as readonly string[]).includes(file.type)) {
      setUploadError("Please upload a PNG, JPG or SVG file.");
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      setUploadError("The file is larger than 5 MB.");
      return;
    }
    try {
      const result = await analyseLogo(file);
      if (current !== selection.current) {
        URL.revokeObjectURL(result.url);
        return;
      }
      setLogo(result);
    } catch {
      if (current === selection.current) setUploadError("We could not read this file. Please try another one.");
    }
  }

  const e = state.errors ?? {};
  const v = state.values ?? {};

  const spec: [string, string][] = [
    ["Size", `${size.name}, ${size.lengthMm} mm`],
    ["Filter tip", size.tipMm ? `${size.tipMm} mm` : `[${DEFAULT_TIP_MM} mm, to be confirmed]`],
    ["Paper", proofPapers.find((p) => p.slug === paper)?.label ?? paper],
    ["Logo on filter", fit ? `${fit.widthMm.toFixed(1)} mm × ${fit.heightMm.toFixed(1)} mm` : "No logo yet"],
    ["Brand name", brandName || "None"],
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[22rem_1fr]">
      <div className="no-print space-y-6">
        <div>
          <label htmlFor="logo" className="block font-display font-bold">1. Upload your logo</label>
          <input id="logo" type="file" accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml" onChange={onFile}
            className="mt-2 block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:font-semibold file:text-white" />
          <p className="mt-1 text-xs text-ink/60">PNG, JPG or SVG, up to 5 MB. Your logo stays in your browser.</p>
          {uploadError ? <p role="alert" className="mt-1 text-sm text-red-600">{uploadError}</p> : null}
          {logo ? (
            <p className="mt-2 text-sm">
              On the filter: <strong>{fit?.widthMm.toFixed(1)} mm wide</strong>, <strong>{fit?.heightMm.toFixed(1)} mm high</strong>
              {fit?.scaled ? " (scaled down so it fits the filter)" : null}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="brandName" className="block font-display font-bold">2. Brand name</label>
          <input id="brandName" type="text" maxLength={BRAND_NAME_MAX} value={brandName} onChange={(ev) => setBrandName(ev.target.value)}
            className="mt-2 w-full rounded-lg border border-ink/20 px-3 py-2.5" placeholder="Your brand" />
        </div>
        <fieldset>
          <legend className="font-display font-bold">3. Paper</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {proofPapers.map((p) => (
              <button key={p.slug} type="button" aria-pressed={paper === p.slug} onClick={() => setPaper(p.slug)}
                className={cn("flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium",
                  paper === p.slug ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink/50")}>
                <span aria-hidden className="h-3.5 w-3.5 rounded-full border border-ink/20" style={{ backgroundColor: p.color }} />
                {p.label}
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="size" className="block font-display font-bold">4. Size</label>
          <select id="size" value={sizeSlug} onChange={(ev) => setSizeSlug(ev.target.value)} className="mt-2 w-full rounded-lg border border-ink/20 px-3 py-2.5">
            {sizes.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name}, {s.lengthMm} mm</option>
            ))}
          </select>
        </div>
      </div>

      <div id="proof-sheet" className="space-y-8">
        <div className="hidden print:block">
          <p className="font-display text-2xl font-extrabold">Custom Cones, print proof</p>
          <p className="text-sm">Date: {today}</p>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-white p-4">
          <ConeDrawing lengthMm={size.lengthMm} tipMm={tipMm} paperColor={paperColor} title={`${size.name} in ${paper} paper`} className="h-24 w-full" />
        </div>
        <div className="grid gap-4 sm:grid-cols-3 print:grid-cols-1 print:justify-items-start">
          {variants.map((variant) => (
            <FilterVariant key={variant} variant={variant} tipMm={tipMm} logoUrl={logo?.url ?? null} logoWidthMm={fit?.widthMm ?? 0} logoHeightMm={fit?.heightMm ?? 0} brandName={brandName} inkColor={inkColor} />
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="text-lg font-extrabold">Specification</h2>
            <table className="mt-2 w-full text-sm">
              <tbody>
                {spec.map(([k, val]) => (
                  <tr key={k} className="border-b border-ink/10">
                    <th scope="row" className="py-2 pr-3 text-left font-semibold">{k}</th>
                    <td className="py-2">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="text-lg font-extrabold">Print colours</h2>
            {pantones.length === 0 ? (
              <p className="mt-2 text-sm text-ink/60">Upload a logo to see the closest Pantone colours.</p>
            ) : (
              <ul className="mt-2 space-y-2 text-sm">
                {pantones.map(({ rgb, pantone }) => (
                  <li key={pantone.name} className="flex items-center gap-3">
                    <span aria-hidden className="h-6 w-6 rounded border border-ink/20" style={{ backgroundColor: rgbToHex(rgb) }} />
                    <span aria-hidden className="h-6 w-6 rounded border border-ink/20" style={{ backgroundColor: pantone.hex }} />
                    <span>
                      Logo {rgbToHex(rgb)} → closest <strong>Pantone {pantone.name}</strong>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-xs text-ink/60">
              Pantone matches are an approximation. Our designers confirm the exact colours before printing.
            </p>
          </div>
        </div>

        <div className="hidden break-inside-avoid border-t-2 border-ink pt-6 print:block">
          <p className="font-display text-lg font-extrabold">Approval</p>
          <div className="mt-6 grid grid-cols-3 gap-6 text-sm">
            {["Name", "Date", "Signature"].map((label) => (
              <div key={label}>
                <div className="h-10 border-b border-ink" />
                <p className="mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="no-print flex flex-wrap gap-3">
          <button type="button" onClick={() => { track("proof_download"); window.print(); }}
            className="rounded-full border border-ink px-6 py-3 font-display font-bold hover:bg-ink/5">
            Download proof as PDF
          </button>
        </div>

        <form action={formAction} className="no-print space-y-4 rounded-2xl bg-neutral-50 p-6" noValidate>
          <h2 className="text-xl font-extrabold">Send to our designers</h2>
          <p className="text-sm text-ink/70">We check your proof and send your free sample pack with it.</p>
          <input type="hidden" name="brandName" value={brandName} />
          <input type="hidden" name="paper" value={paper} />
          <input type="hidden" name="size" value={sizeSlug} />
          <input type="hidden" name="logoName" value={logo?.name ?? ""} />
          {pantones.map(({ pantone }) => <input key={pantone.name} type="hidden" name="colours" value={pantone.name} />)}
          <div aria-hidden className="hidden"><input name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></div>
          {([
            ["company", "Company", "text", "organization"],
            ["email", "Email", "email", "email"],
            ["address", "Delivery address for the sample pack", "text", "street-address"],
          ] as const).map(([name, label, type, auto]) => (
            <div key={name}>
              <label htmlFor={`proof-${name}`} className="block text-sm font-semibold">{label} <span aria-hidden className="text-red-600">*</span></label>
              <input id={`proof-${name}`} name={name} type={type} required autoComplete={auto} defaultValue={v[name]}
                aria-invalid={Boolean(e[name])} aria-describedby={e[name] ? `proof-${name}-error` : undefined}
                className={cn("mt-1 w-full rounded-lg border bg-white px-3 py-2.5", e[name] ? "border-red-500" : "border-ink/20")} />
              {e[name] ? <p id={`proof-${name}-error`} className="mt-1 text-sm text-red-600">{e[name]}</p> : null}
            </div>
          ))}
          {state.message ? <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{state.message}</p> : null}
          <button type="submit" disabled={pending} className="rounded-full bg-brand px-6 py-3 font-display font-bold text-ink hover:brightness-95 disabled:opacity-60">
            {pending ? "Sending…" : "Send to our designers"}
          </button>
        </form>
      </div>
    </div>
  );
}
