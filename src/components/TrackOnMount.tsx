"use client";

import { useEffect } from "react";
import { track, type TrackEvent } from "@/lib/track";

/**
 * Feuert das Event einmal je abgeschickter Anfrage (ref aus der Server Action).
 * Die ref wird danach aus der URL entfernt und im localStorage vermerkt: Neuladen, Lesezeichen,
 * ein neuer Tab oder ein Direktaufruf ohne ref zählen nicht.
 */
export function TrackOnMount({ event, requestRef }: { event: TrackEvent; requestRef: string | null }) {
  useEffect(() => {
    if (!requestRef) return;
    const url = new URL(window.location.href);
    url.searchParams.delete("ref");
    window.history.replaceState(window.history.state, "", url);
    const key = `tracked:${requestRef}`;
    try {
      if (window.localStorage.getItem(key)) return;
      window.localStorage.setItem(key, "1");
    } catch {
      // Ohne Speicher (z. B. gesperrt) lieber nicht zählen als doppelt
      return;
    }
    track(event);
  }, [event, requestRef]);
  return null;
}
