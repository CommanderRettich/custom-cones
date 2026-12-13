"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatEur } from "@/data/catalog";
import { tubePrices, tubes } from "@/data/tubes";
import { cn } from "@/lib/utils";

const ZOOM = 2.2;
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function TubesSection() {
  const [index, setIndex] = useState(2);
  const tube = tubes[index];
  const step = (d: number) => setIndex((i) => (i + d + tubes.length) % tubes.length);
  const tx = clamp((0.5 - tube.x * ZOOM) * 100, -(ZOOM - 1) * 100, 0);
  const ty = clamp((0.5 - tube.y * ZOOM) * 100, -(ZOOM - 1) * 100, 0);

  return (
    <section id="tubes" className="scroll-mt-24 bg-white px-6 py-[88px]">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="font-display text-[32px] font-extrabold leading-tight tracking-tight sm:text-[42px]">Tubes in 11 colours</h2>
        <p className="mt-3 max-w-[760px] text-lg leading-relaxed text-muted">
          Keep pre-rolls fresh and tell your flavours apart at a glance. CBD shops use one colour per strain or taste, so
          customers find their favourite without reading the label.
        </p>
        <div className="mt-8 mb-5 flex flex-wrap items-stretch gap-6">
          <div className="relative aspect-[2220/760] min-w-0 flex-[999_1_560px] overflow-hidden rounded-[20px] border border-[#eee] bg-white">
            <Image
              src="/images/tubes.jpg"
              alt="Plastic tubes 112 mm in eleven colours"
              width={2220}
              height={760}
              sizes="(min-width: 1248px) 900px, 100vw"
              className="block h-full w-full origin-top-left transition-transform duration-[600ms] ease-out motion-reduce:transition-none"
              style={{ transform: `translate(${tx}%, ${ty}%) scale(${ZOOM})` }}
            />
          </div>
          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3 rounded-[20px] border border-[#eee] p-[18px]">
            <Image
              src={`/images/tubes/${tube.slug}.jpg`}
              alt={`${tube.name} tube detail`}
              width={400}
              height={400}
              className="aspect-square w-full rounded-[14px] object-cover"
            />
            <div className="flex items-baseline justify-between gap-2.5">
              <p className="font-display text-[22px] font-extrabold">{tube.name}</p>
              <p className="text-[13px] text-muted">{tube.code}</p>
            </div>
            <p className="text-sm text-muted">Plastic tube 112 mm, 1,000 per box</p>
          </div>
        </div>
        <div className="mb-9 flex flex-wrap items-center gap-2.5">
          <button type="button" aria-label="Previous colour" onClick={() => step(-1)} className="h-11 w-11 rounded-full border-2 border-ink bg-white text-lg">
            ‹
          </button>
          <button type="button" aria-label="Next colour" onClick={() => step(1)} className="h-11 w-11 rounded-full border-2 border-ink bg-white text-lg">
            ›
          </button>
          {tubes.map((t, i) => (
            <button
              key={t.slug}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "flex items-center gap-2 rounded-full border-2 border-ink px-3.5 py-2 text-sm font-semibold",
                i === index ? "bg-ink text-white" : "bg-white text-ink",
              )}
            >
              <span aria-hidden className="h-3.5 w-3.5 rounded-full border border-ink/30" style={{ backgroundColor: t.color }} />
              {t.name}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="t w-full min-w-[640px]">
            <thead>
              <tr>
                <th scope="col" className="w-[40%] bg-mist">Tube</th>
                <th scope="col" className="w-[20%] bg-mist">Length</th>
                <th scope="col" className="w-[20%] bg-mist !text-right">Per box</th>
                <th scope="col" className="w-[20%] bg-mist !text-right">List price per box</th>
              </tr>
            </thead>
            <tbody>
              {tubePrices.map((row) => (
                <tr key={`${row.tube}-${row.lengthMm}`}>
                  <th scope="row" className="!font-normal">{row.tube}</th>
                  <td>{row.lengthMm} mm</td>
                  <td className="!text-right tabular-nums">{row.perBox}</td>
                  <td className="!text-right tabular-nums">{formatEur(row.priceEur)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-[#111] px-7 py-6 text-white">
          <p className="font-display text-xl font-bold">Your own logo on the tube or the cork stopper?</p>
          <Link href="/proof-generator" className="rounded-full bg-brand px-[22px] py-[15px] font-bold text-ink hover:brightness-95">
            Upload your logo, free request
          </Link>
        </div>
      </div>
    </section>
  );
}
