export function resolveSeasonalCopy({
  seasonal,
  isPro,
}: {
  seasonal: any;
  isPro: boolean;
}) {
  if (!seasonal) {
    return null;
  }

  const gateMonth = (month: any) => ({
    month: month.month,
    focus: month.focus,
    actions: Array.isArray(month.actions) ? month.actions : [],
    avoid: Array.isArray(month.avoid) ? month.avoid : [],
    notes:
      isPro && Array.isArray(month.notes)
        ? month.notes
        : [],
  });

  return {
    currentMonth: gateMonth(seasonal.currentMonth),
    nextMonth: gateMonth(seasonal.nextMonth),

    // 🔒 PRO-ONLY CONTEXT
    notes:
      isPro && Array.isArray(seasonal.notes)
        ? seasonal.notes
        : [],

    upgradeHint: seasonal.upgradeHint ?? null,
  };
}
