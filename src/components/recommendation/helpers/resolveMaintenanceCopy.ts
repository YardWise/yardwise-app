// helpers/resolveMaintenanceCopy.ts

type EngineMaintenance = {
  climate?: string;
  month?: string;
  certainty?: string;
  source?: string;
};

export function resolveMaintenanceHeadline(
  maintenance: EngineMaintenance | null | undefined,
) {
  if (!maintenance) return "Maintenance guidance";

  if (maintenance.month) {
    return `Maintenance guidance for ${maintenance.month}`;
  }

  return "Maintenance guidance";
}

export function resolveMaintenanceSubhead(
  maintenance: EngineMaintenance | null | undefined,
) {
  if (!maintenance) return "";

  const parts: string[] = [];

  if (maintenance.climate) {
    parts.push(`Climate: ${maintenance.climate}`);
  }

  if (maintenance.certainty) {
    parts.push(`Certainty: ${maintenance.certainty}`);
  }

  if (maintenance.source) {
    parts.push(`Source: ${maintenance.source}`);
  }

  return parts.join(" • ");
}

/**
 * High-level framing copy shown near the top of the tab.
 * Intentionally reinforces restraint and protection.
 */
export function resolveMaintenanceExplanation(
  maintenance: EngineMaintenance | null | undefined,
) {
  if (!maintenance) {
    return "Maintenance guidance adapts to seasonal conditions and turf activity.";
  }

  if (maintenance.certainty === "low") {
    return "Guidance is conservative due to limited confirmation. Focus on protection and avoid forcing changes.";
  }

  return "Maintenance actions are designed to preserve turf health and prevent damage during this period.";
}
