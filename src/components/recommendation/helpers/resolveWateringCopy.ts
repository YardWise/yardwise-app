// helpers/resolveWateringCopy.ts

type WateringSummary = {
  headline?: string;
  dominantRisk?: string;
  riskLevel?: string;
  explanation?: string;
};

type DominantRisk = {
  type?: string;
  severity?: string;
  explanation?: string;
};

type EngineWatering = {
  summary?: WateringSummary;
  dominantRisk?: DominantRisk;
};

export function resolveWateringHeadline(
  watering: EngineWatering | null | undefined,
) {
  return (
    watering?.summary?.headline ?? "Watering guidance tailored to your lawn"
  );
}

export function resolveWateringRisk(
  watering: EngineWatering | null | undefined,
) {
  return {
    type:
      watering?.summary?.dominantRisk ??
      watering?.dominantRisk?.type ??
      "unknown",
    level:
      watering?.summary?.riskLevel ??
      watering?.dominantRisk?.severity ??
      "unknown",
    explanation:
      watering?.summary?.explanation ??
      watering?.dominantRisk?.explanation ??
      "",
  };
}

/**
 * Human explanation used at the top of the Watering tab.
 * This intentionally avoids schedules and focuses on behavior.
 */
export function resolveWateringExplanation(
  watering: EngineWatering | null | undefined,
) {
  const risk = resolveWateringRisk(watering);

  if (risk.type === "overwatering") {
    return (
      risk.explanation ||
      "Excess watering is more harmful than helpful right now. Grass demand is low, and moisture lingers longer in soil."
    );
  }

  if (risk.type === "underwatering") {
    return (
      risk.explanation ||
      "Water stress is more likely than excess moisture. Monitor soil dryness and turf response carefully."
    );
  }

  return (
    risk.explanation ||
    "Watering needs depend on soil moisture, turf activity, and weather conditions."
  );
}
