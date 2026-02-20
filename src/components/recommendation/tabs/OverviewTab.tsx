import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

function capitalize(val: string) {
  if (!val) return val;
  return val.charAt(0).toUpperCase() + val.slice(1).replace(/_/g, " ");
}

function severityBadge(severity: string) {
  if (severity === "high") return "🔴";
  if (severity === "medium") return "🟡";
  return "🟢";
}

export default function OverviewTab({ data }) {
  const geocode = data?.geocode ?? {};
  const confidence = data?.confidence ?? {};
  const userCtx = data?.user_context ?? {};
  const limitations = data?.primary_limitations ?? [];

  return (
    <View style={{ gap: spacing.md }}>
      <Text muted>
        This report analyzes soil structure, drainage behavior, and known
        regional conditions to explain what's influencing lawn growth at your
        address.
      </Text>

      <ReportSection title="Report Summary">
        <View style={{ gap: spacing.xs }}>
          <Text>
            <Text style={{ fontWeight: "600" }}>Address: </Text>
            <Text muted>{geocode.formatted}</Text>
          </Text>
          {userCtx.grass_type && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Grass type: </Text>
              <Text muted>{userCtx.grass_type}</Text>
            </Text>
          )}
          {userCtx.lawn_stage && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Lawn stage: </Text>
              <Text muted>{capitalize(userCtx.lawn_stage)}</Text>
            </Text>
          )}
          {userCtx.primary_goal && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Primary goal: </Text>
              <Text muted>{capitalize(userCtx.primary_goal)}</Text>
            </Text>
          )}
        </View>
      </ReportSection>

      {limitations.length > 0 && (
        <ReportSection title="Key Limitations Identified">
          <View style={{ gap: spacing.md }}>
            {limitations.map((lim) => (
              <View key={lim.id} style={{ gap: 2 }}>
                <Text style={{ fontWeight: "600" }}>
                  {severityBadge(lim.severity)} {lim.label}
                </Text>
                <Text muted>{lim.effect}</Text>
              </View>
            ))}
          </View>
        </ReportSection>
      )}

      <ReportSection title="Data Confidence">
        <Text>
          <Text style={{ fontWeight: "600" }}>Confidence: </Text>
          <Text muted>
            {confidence.score ?? "—"}% — {capitalize(confidence.level ?? "")}
          </Text>
        </Text>
        {confidence.data_quality && (
          <Text muted style={{ marginTop: spacing.xs }}>
            Data quality: {confidence.data_quality}
          </Text>
        )}
        {confidence.notes?.length > 0 && (
          <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
            {confidence.notes.map((note, i) => (
              <Text key={i} muted>
                • {note}
              </Text>
            ))}
          </View>
        )}
      </ReportSection>

      {confidence.data_sources?.length > 0 && (
        <ReportSection title="Data Sources">
          <View style={{ gap: spacing.sm }}>
            {confidence.data_sources.map((src, i) => (
              <View key={i} style={{ gap: 2 }}>
                <Text style={{ fontWeight: "600" }}>{src.name}</Text>
                <Text muted>{src.description}</Text>
              </View>
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}
