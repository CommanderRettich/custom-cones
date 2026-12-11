"use client";

import { useSyncExternalStore } from "react";
import { defaultSamplePapers, defaultSampleSizes } from "@/data/sample";

// Gemeinsame Auswahl für das Musterpaket: die Strain-Chips im Papier-Abschnitt und das
// Formular unten lesen und schreiben denselben Stand.
export type SampleSelection = {
  papers: string[];
  sizes: string[];
  strains: string[];
};

// Startauswahl wie in Falks Board: drei Grundpapiere, King Size und Small 1¼
const initial: SampleSelection = { papers: defaultSamplePapers, sizes: defaultSampleSizes, strains: [] };
let state: SampleSelection = initial;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

export function toggle(kind: keyof SampleSelection, value: string): void {
  const list = state[kind];
  const next = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
  state = { ...state, [kind]: next };
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useSampleSelection(): SampleSelection {
  return useSyncExternalStore(subscribe, () => state, () => initial);
}
