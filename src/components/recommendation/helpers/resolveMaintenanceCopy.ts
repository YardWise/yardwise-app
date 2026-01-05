export function resolveMaintenanceCopy({
  maintenance,
  isPro,
}: {
  maintenance: any;
  isPro: boolean;
}) {
  if (!maintenance) return null;

  const gateMonth = (month: any) => ({
    month: month.month,
    actions: Array.isArray(month.actions) ? month.actions : [],
    avoid: Array.isArray(month.avoid) ? month.avoid : [],
    notes:
      isPro && Array.isArray(month.notes)
        ? month.notes
        : [],
  });

  return {
    climate: maintenance.climate,
    currentMonth: gateMonth(maintenance.currentMonth),
    nextMonth: gateMonth(maintenance.nextMonth),

    // 🔒 PRO-ONLY CONTEXT
    notes:
      isPro && Array.isArray(maintenance.notes)
        ? maintenance.notes
        : [],
  };
}
