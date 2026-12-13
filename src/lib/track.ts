// Conversion-Tracking ohne eigenen Anbieter: Ereignisse landen in window.dataLayer,
// ein Tag-Manager kann sie später abgreifen.
declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export type TrackEvent = "sample_pack_conversion" | "proof_request" | "proof_download" | "configurator_request";

export function track(event: TrackEvent, params: Record<string, string | number> = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}
