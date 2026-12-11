// Auswahl im Musterpaket und Bestellmenge, Stand Falks Board.
export const stageOptions = [
  { value: "small", label: "Small batch, up to 10,000 cones" },
  { value: "10k-100k", label: "10,000 to 100,000 cones a month" },
  { value: "over-100k", label: "More than 100,000 cones a month" },
  { value: "new", label: "Launching a new brand, not sure yet" },
] as const;

export const samplePaperOptions = [
  { value: "original", label: "Original white", color: "#FFFFFF" },
  { value: "natural", label: "Natural", color: "#C8A27A" },
  { value: "hemp", label: "Bio Organic Hemp", color: "#B9C49A" },
  { value: "pink-blush", label: "Pink Blush", color: "#F4B8CF" },
  { value: "blue-breeze", label: "Blue Breeze", color: "#A9D2F0" },
  { value: "green-glow", label: "Green Glow", color: "#B5E3B0" },
  { value: "strain-print", label: "Printed strain name", color: "#111111" },
] as const;

/** value ist der Slug aus catalog.sizes */
export const sampleSizeOptions = [
  { value: "singles", label: "Singles 70 mm" },
  { value: "small", label: "Small 1¼ 84 mm" },
  { value: "small-98", label: "Small 98 mm" },
  { value: "king-size", label: "King Size 109 mm" },
  { value: "king-size-de-luxe", label: "King Size de Luxe" },
  { value: "party", label: "Party 140 mm" },
  { value: "super-sized", label: "Super Sized 180 mm" },
  { value: "giga", label: "Giga 280 mm" },
] as const;

export const defaultSamplePapers = ["original", "natural", "hemp"];
export const defaultSampleSizes = ["king-size", "small"];
