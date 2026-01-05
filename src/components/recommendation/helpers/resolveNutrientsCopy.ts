export function resolveNutrientsCopy({
  nutrients,
  isPro,
}: {
  nutrients: any;
  isPro: boolean;
}) {
  if (!nutrients) {
    return {
      needs: [],
      warnings: [],
      notes: [],
      upgradeHint: null,
    };
  }

  return {
    needs: Array.isArray(nutrients.needs) ? nutrients.needs : [],

    warnings: Array.isArray(nutrients.warnings)
      ? nutrients.warnings
      : [],

    // 🔒 PRO-ONLY INTERPRETATION
    notes:
      isPro && Array.isArray(nutrients.notes)
        ? nutrients.notes
        : [],

    upgradeHint: nutrients.upgradeHint ?? null,
  };
}
