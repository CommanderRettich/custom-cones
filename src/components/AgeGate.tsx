"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const AGE_COOKIE = "cc_age_ok";
const MAX_AGE_DAYS = 30;

function readCookie(name: string): string | null {
  const match = document.cookie.split("; ").find((c) => c.startsWith(`${name}=`));
  if (!match) return null;
  try {
    return decodeURIComponent(match.split("=")[1] ?? "");
  } catch {
    // Kaputt kodiertes Cookie gilt als nicht gesetzt
    return null;
  }
}

// Hält die Bestätigung für diese Sitzung, auch wenn der Browser das Cookie verwirft
let confirmedInMemory = 0;

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Verlangtes Alter, solange keine gültige Bestätigung im Cookie steht, sonst 0. */
function requiredAge(): 0 | 18 | 21 {
  // Der Proxy setzt cc_region bei jeder Anfrage; fehlt es (Cookies blockiert), gilt die strengere Grenze
  const required = readCookie("cc_region") === "row" ? 18 : 21;
  const confirmed = Math.max(Number(readCookie(AGE_COOKIE) ?? "0"), confirmedInMemory);
  return confirmed >= required ? 0 : required;
}

export function AgeGate() {
  // Beim ersten Besuch zeigen; eine Bestätigung gilt 30 Tage
  const minAge = useSyncExternalStore(subscribe, requiredAge, () => 0);
  const [denied, setDenied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // showModal() hält den Fokus im Dialog und macht den Rest der Seite inert
  useEffect(() => {
    const dialog = dialogRef.current;
    if (minAge !== 0 && dialog && !dialog.open) dialog.showModal();
  }, [minAge]);

  if (minAge === 0) return null;

  function confirm() {
    confirmedInMemory = minAge;
    document.cookie = `${AGE_COOKIE}=${minAge}; path=/; max-age=${MAX_AGE_DAYS * 86400}; samesite=lax`;
    for (const l of listeners) l();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="age-gate-title"
      onCancel={(event) => event.preventDefault()}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-transparent p-0 backdrop:bg-ink/95"
    >
      <div className="rounded-2xl bg-white p-8 text-center text-ink">
        <p className="font-display text-sm font-bold uppercase tracking-widest text-ink/60">Custom Cones</p>
        <h2 id="age-gate-title" className="mt-3 font-display text-2xl font-extrabold">
          Are you {minAge} or older?
        </h2>
        <p className="mt-3 text-sm text-ink/70">
          This site is for adults only. We remember your answer for {MAX_AGE_DAYS} days.
        </p>
        {denied ? (
          <p className="mt-6 rounded-lg bg-ink/5 p-4 text-sm" role="alert">
            Sorry, you need to be {minAge} or older to visit this site.
          </p>
        ) : (
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={confirm}
              className="flex-1 rounded-full bg-brand px-5 py-3 font-display font-bold text-ink hover:brightness-95"
            >
              Yes, I am {minAge}+
            </button>
            <button
              type="button"
              onClick={() => setDenied(true)}
              className="flex-1 rounded-full border border-ink/20 px-5 py-3 font-display font-bold hover:bg-ink/5"
            >
              No
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
