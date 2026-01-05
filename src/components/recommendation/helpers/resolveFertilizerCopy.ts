export function resolveFertilizerCopy({
  fertilizer,
}: {
  fertilizer: any;
}) {
  if (!fertilizer) {
    return {
      currentActions: [],
      upcomingActions: [],
      warnings: [],
      avoid: [],
      notes: [],
      productHints: [],
    };
  }

  return {
    currentActions: Array.isArray(fertilizer.currentActions)
      ? fertilizer.currentActions
      : [],

    upcomingActions: Array.isArray(fertilizer.upcomingActions)
      ? fertilizer.upcomingActions
      : [],

    warnings: Array.isArray(fertilizer.warnings)
      ? fertilizer.warnings
      : [],

    avoid: Array.isArray(fertilizer.avoid)
      ? fertilizer.avoid
      : [],

    notes: Array.isArray(fertilizer.notes)
      ? fertilizer.notes
      : [],

    productHints: Array.isArray(fertilizer.productHints)
      ? fertilizer.productHints
      : [],
  };
}
