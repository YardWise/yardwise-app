// helpers/resolveAmendmentsCopy.ts

type EngineAmendments = {
  posture?: string;
  certainty?: string;
  source?: string;
};

export function resolveAmendmentsHeadline() {
  return "Soil amendment guidance";
}

export function resolveAmendmentsSubhead(
  amendments: EngineAmendments | null | undefined,
) {
  if (!amendments) return "";

  const parts: string[] = [];

  if (amendments.posture) {
    parts.push(`Posture: ${amendments.posture}`);
  }

  if (amendments.certainty) {
    parts.push(`Certainty: ${amendments.certainty}`);
  }

  if (amendments.source) {
    parts.push(`Source: ${amendments.source}`);
  }

  return parts.join(" • ");
}

/**
 * Framing copy for the Amendments tab.
 * Emphasizes reversibility and restraint.
 */
export function resolveAmendmentsExplanation(
  amendments: EngineAmendments | null | undefined,
) {
  if (!amendments) {
    return "Soil amendments should be applied only when soil behavior and chemistry are well understood.";
  }

  if (amendments.posture === "avoid") {
    return "Amendments are not recommended at this time. Structural or chemical changes without testing can cause long-term harm.";
  }

  if (amendments.posture === "optional") {
    return "Some structural amendments may be beneficial, but timing and verification matter more than product choice.";
  }

  if (amendments.posture === "recommended") {
    return "Amendments can meaningfully improve soil performance when applied correctly.";
  }

  return "Amendment guidance is provided conservatively to reduce risk.";
}
