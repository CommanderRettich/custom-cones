// Antwortmöglichkeiten für "Neu oder schon im Verkauf, Menge pro Monat".
export const stageOptions = [
  { value: "new", label: "New, not selling yet" },
  { value: "under-10k", label: "Already selling, under 10,000 cones a month" },
  { value: "10k-50k", label: "Already selling, 10,000 to 50,000 cones a month" },
  { value: "over-50k", label: "Already selling, over 50,000 cones a month" },
] as const;
