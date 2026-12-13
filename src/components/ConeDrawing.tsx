// Strichzeichnung eines Cones, schwarze Linie auf Weiß. Alle Zeichnungen teilen denselben
// Maßstab (1 Einheit = 1 mm), damit die Längen untereinander stimmen. Durchmesser sind schematisch.
const VIEW_WIDTH = 290;
const VIEW_HEIGHT = 40;
const MOUTH_DIAMETER = 7;

export function coneOpening(lengthMm: number): number {
  return Math.min(MOUTH_DIAMETER + lengthMm * 0.1, VIEW_HEIGHT - 6);
}

export function ConeDrawing({
  lengthMm,
  tipMm,
  paperColor = "#FFFFFF",
  tipColor = "#FFFFFF",
  title,
  className,
}: {
  lengthMm: number;
  tipMm: number | null;
  paperColor?: string;
  tipColor?: string;
  title: string;
  className?: string;
}) {
  const x0 = 4;
  const cy = VIEW_HEIGHT / 2;
  const tip = tipMm ?? 26;
  const r0 = MOUTH_DIAMETER / 2;
  const r1 = coneOpening(lengthMm) / 2;
  const rAtTip = r0 + ((r1 - r0) * tip) / lengthMm;
  const end = x0 + lengthMm;
  const xTip = x0 + tip;
  return (
    <svg
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      role="img"
      aria-label={title}
      className={className}
      preserveAspectRatio="xMinYMid meet"
    >
      <title>{title}</title>
      <polygon
        points={`${xTip},${cy - rAtTip} ${end},${cy - r1} ${end},${cy + r1} ${xTip},${cy + rAtTip}`}
        fill={paperColor}
        stroke="#0F0F0F"
        strokeWidth={0.8}
        strokeLinejoin="round"
      />
      <polygon
        points={`${x0},${cy - r0} ${xTip},${cy - rAtTip} ${xTip},${cy + rAtTip} ${x0},${cy + r0}`}
        fill={tipColor}
        stroke="#0F0F0F"
        strokeWidth={0.8}
        strokeLinejoin="round"
      />
      <ellipse cx={end} cy={cy} rx={1.2} ry={r1} fill="none" stroke="#0F0F0F" strokeWidth={0.8} />
    </svg>
  );
}
