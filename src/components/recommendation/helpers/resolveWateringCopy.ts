export function resolveWateringCopy({
  watering,
  isPro,
}: {
  watering: any;
  isPro: boolean;
}) {
  if (!watering || !watering.guidance) {
    return {
      recommended: [],
      avoid: [],
      notes: [],
      schedule: null,
    };
  }

  const { guidance, schedule } = watering;

  return {
    recommended: Array.isArray(guidance.recommended)
      ? guidance.recommended
      : [],

    avoid: Array.isArray(guidance.avoid)
      ? guidance.avoid
      : [],

    // 🔒 PRO-ONLY DATA GATE
    notes:
      isPro && Array.isArray(guidance.notes)
        ? guidance.notes
        : [],

    // 🔒 PRO-ONLY SCHEDULE
    schedule:
      isPro && schedule?.daily?.length
        ? schedule
        : null,
  };
}
