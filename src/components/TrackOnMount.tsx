"use client";

import { useEffect } from "react";
import { track, type TrackEvent } from "@/lib/track";

/** Feuert das Event einmal je abgeschickter Anfrage (ref aus der Server Action), nicht bei Neuladen oder Direktaufruf. */
export function TrackOnMount({ event, requestRef }: { event: TrackEvent; requestRef: string | null }) {
  useEffect(() => {
    if (!requestRef) return;
    const key = `tracked:${requestRef}`;
    try {
      if (window.sessionStorage.getItem(key)) return;
      window.sessionStorage.setItem(key, "1");
    } catch {
      // Ohne sessionStorage (z. B. gesperrt) lieber nicht zählen als doppelt
      return;
    }
    track(event);
  }, [event, requestRef]);
  return null;
}
