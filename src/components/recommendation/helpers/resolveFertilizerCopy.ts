// helpers/resolveFertilizerCopy.ts

type EngineFertilizer = {
  posture?: string;
  certainty?: string;
  source?: string;
};

export function resolveFertilizerHeadline() {
  return "Fertilizer guidance";
}

export function resolveFertilizerSubhead(
  fertilizer: EngineFertilizer | null | undefined,
) {
  if (!fertilizer) return "";

  const parts: string[] = [];

  if (fertilizer.posture) {
    parts.push(`Posture: ${fertilizer.posture}`);
  }

  if (fertilizer.certainty) {
    parts.push(`Certainty: ${fertilizer.certainty}`);
  }

  if (fertilizer.source) {
    parts.push(`Source: ${fertilizer.source}`);
  }

  return parts.join(" • ");
}

/**
 * High-level framing copy.
 * The posture is the most important signal.
 */
export function resolveFertilizerExplanation(
  fertilizer: EngineFertilizer | null | undefined,
) {
  if (!fertilizer) {
    return "Fertilizer guidance depends on timing, soil conditions, and turf activity.";
  }

  if (fertilizer.posture === "avoid") {
    return "Fertilizer is not recommended right now. Applying nutrients during this period can damage turf and soil health.";
  }

  if (fertilizer.posture === "optional") {
    return "Fertilizer may be applied cautiously, but benefits depend heavily on timing and rate.";
  }

  if (fertilizer.posture === "recommended") {
    return "Fertilizer can support growth when applied correctly at this time.";
  }

  return "Fertilizer guidance is provided conservatively to reduce risk.";
}
