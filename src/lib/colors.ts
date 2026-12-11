import { pantoneColors, type PantoneColor } from "@/data/pantone";

export type Rgb = [number, number, number];

export function hexToRgb(hex: string): Rgb {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]: Rgb): string {
  return `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

/** Gewichteter RGB-Abstand ("redmean"), gut genug für die Zuordnung zur nächsten Pantone-Farbe. */
export function colorDistance(a: Rgb, b: Rgb): number {
  const rMean = (a[0] + b[0]) / 2;
  const dr = a[0] - b[0];
  const dg = a[1] - b[1];
  const db = a[2] - b[2];
  return Math.sqrt((2 + rMean / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rMean) / 256) * db * db);
}

export function nearestPantone(rgb: Rgb): PantoneColor {
  let best = pantoneColors[0];
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const p of pantoneColors) {
    const d = colorDistance(rgb, hexToRgb(p.hex));
    if (d < bestDistance) {
      best = p;
      bestDistance = d;
    }
  }
  return best;
}

/**
 * Die bis zu zwei häufigsten Farben eines Bildes. Transparente und fast weiße Pixel zählen
 * nicht mit. Farben werden auf 4 Bit je Kanal gruppiert; die zweite Farbe muss sich deutlich
 * von der ersten unterscheiden.
 */
export function dominantColors(data: Uint8ClampedArray, max = 2): Rgb[] {
  const buckets = new Map<number, { count: number; sum: Rgb }>();
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
    if (a < 128) continue;
    if (r > 235 && g > 235 && b > 235) continue;
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    const bucket = buckets.get(key) ?? { count: 0, sum: [0, 0, 0] as Rgb };
    bucket.count += 1;
    bucket.sum = [bucket.sum[0] + r, bucket.sum[1] + g, bucket.sum[2] + b];
    buckets.set(key, bucket);
  }
  const ranked = [...buckets.values()]
    .sort((x, y) => y.count - x.count)
    .map((b): Rgb => [b.sum[0] / b.count, b.sum[1] / b.count, b.sum[2] / b.count]);
  const result: Rgb[] = [];
  for (const c of ranked) {
    if (result.every((r) => colorDistance(r, c) > 120)) result.push(c);
    if (result.length === max) break;
  }
  return result;
}
