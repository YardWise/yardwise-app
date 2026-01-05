export function resolveAmendmentsCopy({
  amendments,
}: {
  amendments: any;
}) {
  if (!amendments) {
    return {
      actions: [],
      avoid: [],
      notes: [],
    };
  }

  return {
    actions: Array.isArray(amendments.actions)
      ? amendments.actions
      : [],

    avoid: Array.isArray(amendments.avoid)
      ? amendments.avoid
      : [],

    notes: Array.isArray(amendments.notes)
      ? amendments.notes
      : [],
  };
}
