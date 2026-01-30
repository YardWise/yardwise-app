// helpers/resolveSeasonalCopy.ts

type EngineSeasonal = {
  month?: string;
  season?: string;
  focus?: string;
  certainty?: string;
  source?: string;
};

export function resolveSeasonalHeadline(
  seasonal: EngineSeasonal | null | undefined,
) {
  if (!seasonal) return "Seasonal guidance";

  if (seasonal.month && seasonal.season) {
    return `${seasonal.month} • ${capitalize(seasonal.season)}`;
  }

  return "Seasonal guidance";
}

export function resolveSeasonalSubhead(
  seasonal: EngineSeasonal | null | undefined,
) {
  if (!seasonal) return "";

  const parts: string[] = [];

  if (seasonal.focus) {
    parts.push(`Focus: ${seasonal.focus}`);
  }

  if (seasonal.certainty) {
    parts.push(`Certainty: ${seasonal.certainty}`);
  }

  if (seasonal.source) {
    parts.push(`Source: ${seasonal.source}`);
  }

  return parts.join(" • ");
}

/**
 * High-level framing copy for the Seasonal tab.
 * Reinforces patience and seasonal restraint.
 */
export function resolveSeasonalExplanation(
  seasonal: EngineSeasonal | null | undefined,
) {
  if (!seasonal) {
    return "Seasonal guidance reflects how lawns typically behave throughout the year.";
  }

  if (seasonal.season === "winter") {
    return "Winter is a period of dormancy for warm-season turf. The goal is protection and preparation, not stimulation.";
  }

  if (seasonal.season === "summer") {
    return "Summer is a high-stress growth period. Management focuses on stress reduction and recovery rather than pushing growth.";
  }

  return "Seasonal guidance helps align maintenance decisions with natural turf growth cycles.";
}

function capitalize(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}
