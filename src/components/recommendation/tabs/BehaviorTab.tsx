import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

function severityBadge(severity: string) {
  if (severity === "high") return "🔴";
  if (severity === "medium") return "🟡";
  return "🟢";
}

export default function BehaviorTab({ data }) {
  const behaviorExpl = data?.behavior_explanation ?? {};
  const limitations = data?.primary_limitations ?? [];
  const observations = behaviorExpl.observations ?? [];

  // Map limitation id → label for cross-referencing
  const limitationMap: Record<string, string> = Object.fromEntries(
    limitations.map((l) => [l.id, l.label]),
  );

  return (
    <View style={{ gap: spacing.md }}>
      <Text muted>
        Understanding why your lawn behaves the way it does helps you focus on
        root causes rather than treating symptoms.
      </Text>

      {behaviorExpl.headline && (
        <ReportSection title="Overview">
          <Text style={{ fontWeight: "600" }}>{behaviorExpl.headline}</Text>
        </ReportSection>
      )}

      {observations.length > 0 && (
        <ReportSection title="Symptom Explanations">
          <View style={{ gap: spacing.lg }}>
            {observations.map((obs, i) => (
              <View key={i} style={{ gap: spacing.xs }}>
                <Text style={{ fontWeight: "600" }}>• {obs.symptom}</Text>
                <Text muted>{obs.mechanism}</Text>
                {limitationMap[obs.root_cause_id] && (
                  <Text muted style={{ fontStyle: "italic" }}>
                    Root cause: {limitationMap[obs.root_cause_id]}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </ReportSection>
      )}

      {limitations.length > 0 && (
        <ReportSection title="Limitation Details">
          <View style={{ gap: spacing.lg }}>
            {limitations.map((lim) => (
              <View key={lim.id} style={{ gap: spacing.xs }}>
                <Text style={{ fontWeight: "600" }}>
                  {severityBadge(lim.severity)} {lim.label}
                </Text>
                <Text muted>
                  <Text style={{ fontWeight: "600" }}>Cause: </Text>
                  {lim.cause}
                </Text>
                <Text muted>
                  <Text style={{ fontWeight: "600" }}>Effect: </Text>
                  {lim.effect}
                </Text>
                <Text muted style={{ fontStyle: "italic" }}>
                  Data basis: {lim.data_basis}
                </Text>
              </View>
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}
