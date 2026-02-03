// helpers/resolveNutrientsCopy.ts

type EngineNutrients = {
  certainty?: string;
  source?: string;
  inferred?: {
    texture?: string;
    drainage?: string;
  };
};

export function resolveNutrientsHeadline() {
  return "Nutrient guidance for current conditions";
}

export function resolveNutrientsSubhead(
  nutrients: EngineNutrients | null | undefined,
) {
  if (!nutrients) return "";

  const parts: string[] = [];

  if (nutrients.certainty) {
    parts.push(`Certainty: ${nutrients.certainty}`);
  }

  if (nutrients.source) {
    parts.push(`Source: ${nutrients.source}`);
  }

  return parts.join(" • ");
}

/**
 * High-level framing copy for the Nutrients tab.
 * Explicitly discourages unnecessary application.
 */
export function resolveNutrientsExplanation(
  nutrients: EngineNutrients | null | undefined,
) {
  if (!nutrients) {
    return "Nutrient guidance depends on soil chemistry, timing, and turf activity.";
  }

  if (nutrients.certainty === "low") {
    return "Nutrient needs are estimated. Applying fertilizers without testing can cause more harm than benefit.";
  }

  return "Nutrient guidance helps prevent deficiencies while avoiding over-application and long-term soil issues.";
}

export function resolveNutrientsInference(
  nutrients: EngineNutrients | null | undefined,
) {
  if (!nutrients?.inferred) return null;

  const { texture, drainage } = nutrients.inferred;

  if (texture && drainage) {
    return `Inferred from ${texture} soil with ${drainage} drainage.`;
  }

  if (texture) {
    return `Inferred from ${texture} soil.`;
  }

  if (drainage) {
    return `Inferred from ${drainage} drainage.`;
  }

  return null;
}
