import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";
import { resolveAmendmentsCopy } from "../helpers/resolveAmendmentsCopy";
import { capitalizeFirst } from "../helpers/textFormat";

export default function AmendmentsTab({ data }) {
  const amendments = data?.recommendations?.amendments;
  if (!amendments) return null;

  const { actions, avoid, notes } =
    resolveAmendmentsCopy({ amendments });

  return (
    <View style={{ gap: spacing.xxl }}>
      {/* INTRO */}
      <Text muted>
        Soil amendments are used to improve physical structure, organic matter,
        and long-term soil performance. Incorrect amendments can cause permanent
        damage and should be applied carefully.
      </Text>

      {/* RECOMMENDED ACTIONS */}
      {actions.length > 0 && (
        <ReportSection title="Recommended Amendments">
          {actions.map((a, idx) => (
            <View key={idx} style={{ marginBottom: spacing.sm }}>
              <Text style={{ fontWeight: "600" }}>
                {capitalizeFirst(a.amendment)}
                {a.priority === "high" ? " (High Priority)" : ""}
              </Text>

              <Text muted style={{ marginTop: spacing.xs }}>
                {capitalizeFirst(a.purpose)}
              </Text>

              {a.how && (
                <Text muted style={{ marginTop: spacing.xs }}>
                  How to apply: {capitalizeFirst(a.how)}
                </Text>
              )}
            </View>
          ))}
        </ReportSection>
      )}

      {/* AVOID */}
      {avoid.length > 0 && (
        <ReportSection title="Avoid These Amendments">
          {avoid.map((item, idx) => (
            <Text key={idx} muted>
              • {capitalizeFirst(item.replace(/_/g, " "))}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* PRO CONTEXT */}
      {notes.length > 0 && (
        <ReportSection title="Why These Recommendations Matter">
          {notes.map((note, idx) => (
            <Text key={idx} muted>
              — {capitalizeFirst(note)}
            </Text>
          ))}
        </ReportSection>
      )}
    </View>
  );
}
