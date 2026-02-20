import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

function RiskBadge({ label, value }: { label: string; value: string }) {
  const color = riskColor(value);
  return (
    <View style={styles.profileRow}>
      <Text style={styles.profileLabel}>{label}</Text>
      <View style={[styles.badge, { backgroundColor: color + "18" }]}>
        <Text style={[styles.badgeText, { color }]}>{value}</Text>
      </View>
    </View>
  );
}

function riskColor(value: string) {
  switch (value?.toLowerCase()) {
    case "high":
      return colors.error;
    case "moderate":
    case "medium":
      return colors.warn;
    case "low":
    case "none":
      return colors.deepForest;
    default:
      return colors.muted;
  }
}

export default function ProWateringTab({ data }) {
  const watering = data?.strategy?.nodes?.watering;
  if (!watering) return null;

  const diag = watering.diagnostic ?? {};
  const exec = watering.execution ?? {};

  const hasSchedule =
    exec.sessions_per_week != null && exec.sessions_per_week > 0;

  return (
    <View style={{ gap: spacing.md }}>
      <ReportSection title="Water Behavior Profile">
        <View style={styles.profileTable}>
          {diag.retention_class && (
            <RiskBadge label="Retention" value={diag.retention_class} />
          )}
          {diag.drainage_rate && (
            <RiskBadge label="Drainage rate" value={diag.drainage_rate} />
          )}
          {diag.drought_risk && (
            <RiskBadge label="Drought risk" value={diag.drought_risk} />
          )}
          {diag.runoff_risk && (
            <RiskBadge label="Runoff risk" value={diag.runoff_risk} />
          )}
        </View>
      </ReportSection>

      <ReportSection title="Current Strategy">
        {exec.strategy && (
          <Text style={{ fontWeight: "700", marginBottom: spacing.xs }}>
            {formatStrategy(exec.strategy)}
          </Text>
        )}
        {exec.rationale && <Text muted>{exec.rationale}</Text>}
      </ReportSection>

      <ReportSection title="Watering Schedule">
        {hasSchedule ? (
          <View style={{ gap: spacing.xs }}>
            <Text muted>
              <Text style={{ fontWeight: "600" }}>Weekly target: </Text>
              {exec.weekly_target_inches} in
            </Text>
            <Text muted>
              <Text style={{ fontWeight: "600" }}>Sessions per week: </Text>
              {exec.sessions_per_week}
            </Text>
            {exec.session_depth_inches != null && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Per session: </Text>
                {exec.session_depth_inches} in
              </Text>
            )}
            {exec.runoff_mitigation && (
              <Text muted style={{ marginTop: spacing.xs }}>
                {exec.runoff_mitigation}
              </Text>
            )}
            {exec.grass_watering_note && (
              <Text muted style={{ marginTop: spacing.xs }}>
                {exec.grass_watering_note}
              </Text>
            )}
          </View>
        ) : (
          <View style={{ gap: spacing.xs }}>
            <Text muted>
              Regular irrigation is not recommended at this time.
            </Text>
            {exec.weekly_target_inches != null && exec.weekly_target_inches > 0 && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Minimum: </Text>
                {exec.weekly_target_inches} in/week only if soil stays
                completely dry.
              </Text>
            )}
          </View>
        )}
        {exec.drought_threshold && (
          <Text muted style={{ marginTop: spacing.sm }}>
            <Text style={{ fontWeight: "600" }}>Drought threshold: </Text>
            {exec.drought_threshold}
          </Text>
        )}
      </ReportSection>

      {exec.seasonal_adjustments?.length > 0 && (
        <ReportSection title="Seasonal Adjustments">
          <View style={{ gap: spacing.xs }}>
            {exec.seasonal_adjustments.map((adj: string, i: number) => (
              <Text key={i} muted>
                • {adj}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}

function formatStrategy(strategy: string) {
  const map: Record<string, string> = {
    dormant_hold: "Dormant hold — suspend irrigation",
    deep_infrequent: "Deep, infrequent watering",
    frequent_shallow: "Frequent shallow watering",
    monitor_and_adjust: "Monitor and adjust",
  };
  return map[strategy] ?? strategy.replace(/_/g, " ");
}

const styles = StyleSheet.create({
  profileTable: {
    gap: 6,
  },
  profileRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "rgba(0,0,0,0.02)",
  },
  profileLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },
});
