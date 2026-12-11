"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { sendProof, type ProofFormState } from "@/app/actions/proof";
import { ContactEmails } from "@/components/ContactEmails";
import { sizes } from "@/data/catalog";
import {
  BRAND_NAME_MAX,
  DEFAULT_TIP_MM,
  fitLogo,
  LOGO_TYPES,
  MAX_LOGO_BYTES,
  proofPapers,
  proofSizeSlugs,
  type ProofPaperSlug,
} from "@/data/proof";
import { dominantColors, nearestPantone, rgbToHex, type Rgb } from "@/lib/colors";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { FilterVariant, type Variant } from "./FilterVariant";

type Logo = { url: string; name: string; ratio: number; colours: Rgb[] };

const variants: Variant[] = ["logo", "name", "logo-name"];
const initialState: ProofFormState = {};
const proofSizes = proofSizeSlugs.map((slug) => sizes.find((s) => s.slug === slug)).filter((s) => s !== undefined);

async function analyseLogo(file: File): Promise<Logo> {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  try {
    await img.decode();
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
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

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold",
        active ? "bg-ink text-white" : "bg-white text-ink hover:bg-ink/5",
      )}
    >
      {children}
    </button>
  );
}

const stepTitle = "mb-2.5 block text-[15px] font-bold";

export function ProofGenerator() {
  const [logo, setLogo] = useState<Logo | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [brandName, setBrandName] = useState("");
  const [paper, setPaper] = useState<ProofPaperSlug>("natural");
  const [sizeSlug, setSizeSlug] = useState<string>("king-size");
  const [state, formAction, pending] = useActionState(sendProof, initialState);
  // Zählt Dateiauswahlen, damit eine ältere, langsamere Analyse kein neueres Logo überschreibt
  const selection = useRef(0);

  useEffect(() => {
    return () => {
      if (logo) URL.revokeObjectURL(logo.url);
    };
  }, [logo]);

  const size = proofSizes.find((s) => s.slug === sizeSlug) ?? proofSizes[0];
  const tipMm = size.tipMm ?? DEFAULT_TIP_MM;
  const paperInfo = proofPapers.find((p) => p.slug === paper) ?? proofPapers[0];
  const fit = logo ? fitLogo(logo.ratio) : null;
  // Zwei Logofarben können auf dieselbe Pantone-Farbe fallen: nur einmal führen (eindeutige Keys, max. 2 im Formular)
  const pantones = useMemo(() => {
    const seen = new Set<string>();
    return (logo?.colours ?? [])
      .map((c) => ({ rgb: c, pantone: nearestPantone(c) }))
      .filter((p) => (seen.has(p.pantone.name) ? false : (seen.add(p.pantone.name), true)));
  }, [logo]);
  const inkColor = pantones[0]?.pantone.hex ?? "#0F0F0F";
  const brandShow = brandName.trim().toUpperCase() || "YOUR BRAND";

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
  const logoDims = fit ? `Size logo: ${fit.widthMm.toFixed(1)} x ${fit.heightMm.toFixed(1)} mm` : "Size logo: upload to measure";
  const variantDetails: Record<Variant, string[]> = {
    logo: [`Print on filter ${tipMm} mm`, logoDims],
    name: [`Print on filter ${tipMm} mm`, `Text fitted to ${tipMm - 2} mm`],
    "logo-name": [`Print on filter ${tipMm} mm`, "Logo and text as one block"],
  };
  const printColours = pantones.length ? pantones.map((p) => `Pantone ${p.pantone.name}`).join(" + ") : "read from your logo";

  return (
    <div className="flex flex-wrap items-start gap-8">
      <div className="no-print flex min-w-0 flex-[1_1_340px] flex-col gap-7">
        <div>
          <span className={stepTitle}>1. Your logo</span>
          <label
            htmlFor="logo"
            className="flex cursor-pointer flex-col items-center justify-center gap-1 rounded-[18px] border-2 border-dashed border-[#bbb] bg-[#fafafa] px-5 py-7 text-center hover:border-ink focus-within:border-ink focus-within:ring-2 focus-within:ring-brand"
          >
            {logo ? (
              <span className="flex h-16 items-center">
                <svg viewBox="0 0 100 100" className="h-16 w-16" aria-hidden>
                  <image href={logo.url} width={100} height={100} preserveAspectRatio="xMidYMid meet" />
                </svg>
              </span>
            ) : null}
            <span className="font-bold">{logo ? logo.name : "Upload PNG, JPG or SVG"}</span>
            <span className="text-sm text-muted">{logo ? "Click to choose another file" : "Transparent background works best"}</span>
            <input
              id="logo"
              type="file"
              accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml"
              onChange={onFile}
              className="sr-only"
            />
          </label>
          <p className="mt-1.5 text-xs text-muted">Up to 5 MB. Your logo stays in your browser until you send the request.</p>
          {uploadError ? (
            <p role="alert" className="mt-1 text-sm text-red-600">
              {uploadError}
            </p>
          ) : null}
          {fit?.scaled ? <p className="mt-1 text-sm">Scaled down so it fits the filter.</p> : null}
        </div>
        <div>
          <label htmlFor="brandName" className={stepTitle}>
            2. Brand name on the filter
          </label>
          <input
            id="brandName"
            type="text"
            maxLength={BRAND_NAME_MAX}
            value={brandName}
            onChange={(ev) => setBrandName(ev.target.value)}
            placeholder="YOUR BRAND"
            className="w-full rounded-[10px] border border-[#ccc] p-3.5 outline-none focus:border-ink focus:ring-2 focus:ring-brand"
          />
        </div>
        <fieldset>
          <legend className={stepTitle}>3. Paper</legend>
          <div className="flex flex-wrap gap-2">
            {proofPapers.map((p) => (
              <Pill key={p.slug} active={paper === p.slug} onClick={() => setPaper(p.slug)}>
                {p.label}
              </Pill>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={stepTitle}>4. Size</legend>
          <div className="flex flex-wrap gap-2">
            {proofSizes.map((s) => (
              <Pill key={s.slug} active={sizeSlug === s.slug} onClick={() => setSizeSlug(s.slug)}>
                {s.name} {s.lengthMm} × {s.tipMm ?? DEFAULT_TIP_MM}
              </Pill>
            ))}
          </div>
        </fieldset>
        <div>
          <span className={stepTitle}>5. Your print colours</span>
          {pantones.length === 0 ? (
            <p className="text-sm text-muted">Upload your logo to read your two main colours.</p>
          ) : (
            <ul className="flex flex-wrap gap-3">
              {pantones.map(({ rgb, pantone }) => (
                <li key={pantone.name} className="flex items-center gap-2.5 rounded-[14px] border border-[#e5e5e5] py-2.5 pr-3.5 pl-2.5">
                  <span aria-hidden className="h-10 w-10 rounded-[10px] border border-[#ddd]" style={{ backgroundColor: pantone.hex }} />
                  <span>
                    <span className="block text-sm font-bold">Pantone {pantone.name}</span>
                    <span className="block text-xs text-muted">{rgbToHex(rgb)}, read from logo</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-2 text-[13px] text-muted">
            {pantones.length
              ? "Matched to the nearest Pantone. Our designers confirm the exact colours before print."
              : "We match them to Pantone. Our designers confirm the exact colours before print."}
          </p>
        </div>
      </div>

      <div className="min-w-0 flex-[999_1_640px]">
        <div id="proof-sheet" className="rounded-3xl border border-[#ddd] bg-white p-5 sm:p-7">
          <div className="mb-6 hidden flex-wrap items-start justify-between gap-5 print:flex">
            <p className="rounded-b-2xl bg-[#111] px-[18px] py-3.5 font-display text-xl leading-none font-extrabold text-brand">
              THE ORIGINAL
              <br />
              CONES®
            </p>
            <div className="flex-[1_1_320px] border border-[#111] px-[18px] py-3.5 text-sm leading-[2.1]">
              <p className="font-bold">Approval</p>
              <p>Name: ..............................................</p>
              <p className="flex flex-wrap gap-6">
                <span>Date: ........................</span>
                <span>Signature: ........................</span>
              </p>
            </div>
          </div>
          <div className="mb-6 grid gap-4 sm:grid-cols-3 print:grid-cols-1 print:justify-items-start">
            {variants.map((variant) => (
              <FilterVariant
                key={variant}
                variant={variant}
                tipMm={tipMm}
                logoUrl={logo?.url ?? null}
                logoWidthMm={fit?.widthMm ?? 0}
                logoHeightMm={fit?.heightMm ?? 0}
                brandName={brandName.trim() ? brandShow : ""}
                inkColor={inkColor}
                details={variantDetails[variant]}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-[#eee] pt-[18px]">
            <div className="text-sm leading-relaxed">
              <p className="font-bold">000-0000 {brandShow}</p>
              <p>
                {size.name} {size.lengthMm} x {tipMm} mm
              </p>
              <p>{paperInfo.label.replace("Original white", "White")} paper, with watermark</p>
              <p className="mt-2">Print on filter. Print colours: {printColours}</p>
            </div>
            <div className="flex gap-2" aria-hidden>
              {pantones.map(({ pantone }) => (
                <span key={pantone.name} className="block h-14 w-14 rounded-xl border border-[#ddd]" style={{ backgroundColor: pantone.hex }} />
              ))}
            </div>
          </div>
        </div>

        <form action={formAction} className="no-print mt-7" noValidate>
          <input type="hidden" name="brandName" value={brandName} />
          <input type="hidden" name="paper" value={paper} />
          <input type="hidden" name="size" value={sizeSlug} />
          <input type="hidden" name="logoName" value={logo?.name ?? ""} />
          {pantones.map(({ pantone }) => (
            <input key={pantone.name} type="hidden" name="colours" value={pantone.name} />
          ))}
          <div aria-hidden className="hidden">
            <input name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>
          <p className="mb-3 text-sm text-muted">Where should our designers send the proof and your free sample pack?</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {(
              [
                ["company", "Company", "text", "organization", "Your brand or shop"],
                ["email", "Email", "email", "email", "you@company.com"],
                ["address", "Delivery address", "text", "street-address", "Street, postcode, city, country"],
              ] as const
            ).map(([name, label, type, auto, placeholder]) => (
              <div key={name}>
                <label htmlFor={`proof-${name}`} className="block text-sm font-semibold">
                  {label} <span aria-hidden className="text-red-600">*</span>
                </label>
                <input
                  id={`proof-${name}`}
                  name={name}
                  type={type}
                  required
                  autoComplete={auto}
                  placeholder={placeholder}
                  defaultValue={v[name]}
                  aria-invalid={Boolean(e[name])}
                  aria-describedby={e[name] ? `proof-${name}-error` : undefined}
                  className={cn(
                    "mt-1 w-full rounded-[10px] border bg-white px-3.5 py-3 outline-none focus:border-ink focus:ring-2 focus:ring-brand",
                    e[name] ? "border-red-500" : "border-[#ccc]",
                  )}
                />
                {e[name] ? (
                  <p id={`proof-${name}-error`} className="mt-1 text-sm text-red-600">
                    {e[name]}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
          {state.message ? (
            <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {state.message}
            </p>
          ) : null}
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                track("proof_download");
                window.print();
              }}
              className="rounded-full border-[1.5px] border-ink bg-white px-6 py-4 font-bold hover:bg-ink/5"
            >
              Download proof as PDF
            </button>
            <span className="self-center text-sm text-muted">
              Free and without obligation. <ContactEmails />
            </span>
            <button
              type="submit"
              disabled={pending}
              className="rounded-full bg-brand px-[26px] py-[17px] font-bold text-ink hover:brightness-95 disabled:opacity-60"
            >
              {pending ? "Sending…" : "Send free request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
