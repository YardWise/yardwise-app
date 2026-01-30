import React from "react";
import { View } from "react-native";

import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

type AmendmentAction = {
  key: string;
  label: string;
  category?: string;
  priority?: "low" | "medium" | "high" | string;
};

type EngineAmendments = {
  posture?: string;
  actions?: AmendmentAction[];
  avoid?: string[];
  notes?: string[];
  certainty?: string;
  source?: string;
  upgradeHint?: {
    message?: string;
    unlocks?: string[];
  };
};

export default function AmendmentsTab({ data, isPro }) {
  const amendments: EngineAmendments | undefined =
    data?.recommendations?.amendments;

  if (!amendments) return null;

  const {
    posture = "optional",
    actions = [],
    avoid = [],
    notes = [],
    certainty,
    source,
    upgradeHint,
  } = amendments;

  return (
    <View style={{ gap: spacing.xl }}>
      {/* OVERVIEW */}
      <ReportSection title="Soil Amendments">
        <Text style={{ fontWeight: "700" }}>
          Amendment posture: {resolvePostureLabel(posture)}
        </Text>

        {(certainty || source) && (
          <Text muted style={{ marginTop: spacing.xs }}>
            {certainty ? `Certainty: ${certainty}` : ""}
            {source ? ` • Source: ${source}` : ""}
          </Text>
        )}

        <Text muted style={{ marginTop: spacing.sm }}>
          Amendments change soil behavior. When applied incorrectly, they
          can create long-term problems that are difficult to reverse.
        </Text>
      </ReportSection>

      {/* RECOMMENDED / OPTIONAL ACTIONS */}
      {actions.length > 0 && (
        <ReportSection title="Potential Improvements">
          <Text muted style={{ marginBottom: spacing.sm }}>
            These amendments can improve soil structure when timed and
            applied correctly.
          </Text>

          <View style={{ gap: spacing.sm }}>
            {actions.map((a, i) => (
              <Text key={`action-${i}`} muted>
                • {a.label}
                {a.category ? ` (${a.category})` : ""}
                {a.priority ? ` • Priority: ${a.priority}` : ""}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {/* WHAT TO AVOID */}
      {avoid.length > 0 && (
        <ReportSection title="Avoid Without Testing">
          <Text muted style={{ marginBottom: spacing.sm }}>
            These amendments are commonly misused and should never be
            applied without verified soil chemistry.
          </Text>

          <View style={{ gap: spacing.sm }}>
            {avoid.map((item, i) => (
              <Text key={`avoid-${i}`} muted>
                ⚠ {humanizeKey(item)}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {/* NOTES */}
      {notes.length > 0 && (
        <ReportSection title="Why Amendment Restraint Matters">
          <View style={{ gap: spacing.sm }}>
            {notes.map((note, i) => (
              <Text key={`note-${i}`} muted>
                • {note}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {/* PRO UPGRADE */}
      {!isPro && upgradeHint && (
        <ReportSection title="Improve Accuracy">
          {upgradeHint.message && (
            <Text muted style={{ marginBottom: spacing.sm }}>
              {upgradeHint.message}
            </Text>
          )}

          {Array.isArray(upgradeHint.unlocks) &&
            upgradeHint.unlocks.length > 0 && (
              <View style={{ gap: spacing.sm }}>
                {upgradeHint.unlocks.map((item, i) => (
                  <Text key={`unlock-${i}`} muted>
                    • {item}
                  </Text>
                ))}
              </View>
            )}
        </ReportSection>
      )}
    </View>
  );
}

function resolvePostureLabel(posture: string) {
  switch (posture) {
    case "recommended":
      return "Recommended";
    case "optional":
      return "Optional";
    case "avoid":
      return "Avoid";
    default:
      return posture;
  }
}

function humanizeKey(value: string) {
  return value.replace(/_/g, " ");
}
