"use client";

import { useEffect } from "react";
import { track, type TrackEvent } from "@/lib/track";

export function TrackOnMount({ event }: { event: TrackEvent }) {
  useEffect(() => {
    track(event);
  }, [event]);
  return null;
}
