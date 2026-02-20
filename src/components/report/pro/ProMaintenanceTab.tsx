import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

export default function ProMaintenanceTab({ data }) {
  const maintenanceNode = data?.strategy?.nodes?.maintenance;
  if (!maintenanceNode) return null;

  const exec = maintenanceNode.execution ?? {};
  const aeration = exec.aeration ?? null;
  const mowing = exec.mowing ?? null;
  const tracking = exec.tracking ?? null;

  const checkpoints: any[] = tracking?.checkpoints ?? [];
  const indicators: string[] = tracking?.measurable_indicators ?? [];

  return (
    <View style={{ gap: spacing.md }}>
      {mowing && (
        <ReportSection title="Mowing">
          <View style={styles.profileTable}>
            {mowing.height_inches?.current_target != null && (
              <ProfileRow
                label="Current target"
                value={`${mowing.height_inches.current_target}"`}
              />
            )}
            {mowing.height_inches?.heat_stress != null && (
              <ProfileRow
                label="Heat stress height"
                value={`${mowing.height_inches.heat_stress}"`}
              />
            )}
            {mowing.frequency && (
              <ProfileRow
                label="Frequency"
                value={capitalize(mowing.frequency)}
              />
            )}
          </View>

          {mowing.season_notes?.length > 0 && (
            <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
              {mowing.season_notes.map((note: string, i: number) => (
                <Text key={i} muted>
                  {note}
                </Text>
              ))}
            </View>
          )}

          {mowing.clipping_guidance && (
            <Text muted style={{ marginTop: spacing.sm }}>
              {mowing.clipping_guidance}
            </Text>
          )}

          {mowing.avoid?.length > 0 && (
            <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
              <Text style={{ fontWeight: "600" }}>Avoid</Text>
              {mowing.avoid.map((item: string, i: number) => (
                <Text key={i} muted>
                  ⚠ {item}
                </Text>
              ))}
            </View>
          )}
        </ReportSection>
      )}

      {aeration && (
        <ReportSection title="Aeration">
          <View style={styles.profileTable}>
            {aeration.urgency && (
              <ProfileRow
                label="Urgency"
                value={capitalize(aeration.urgency)}
              />
            )}
            {aeration.type && (
              <ProfileRow label="Type" value={`${aeration.type} aeration`} />
            )}
            {aeration.timing && (
              <ProfileRow label="Timing" value={aeration.timing} />
            )}
            {aeration.passes != null && (
              <ProfileRow
                label="Passes"
                value={`${aeration.passes} (perpendicular directions)`}
              />
            )}
            {aeration.depth_inches != null && (
              <ProfileRow
                label="Depth"
                value={`${aeration.depth_inches}"`}
              />
            )}
          </View>

          {aeration.overseeding_window && (
            <Text muted style={{ marginTop: spacing.sm }}>
              <Text style={{ fontWeight: "600" }}>Overseeding window: </Text>
              {aeration.overseeding_window}
            </Text>
          )}

          {aeration.notes?.length > 0 && (
            <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
              {aeration.notes.map((note: string, i: number) => (
                <Text key={i} muted>
                  • {note}
                </Text>
              ))}
            </View>
          )}
        </ReportSection>
      )}

      {checkpoints.length > 0 && (
        <ReportSection title="Progress Checkpoints">
          <View style={{ gap: spacing.sm }}>
            {checkpoints.map((cp, i) => (
              <View key={i} style={styles.checkpointCard}>
                <View style={styles.checkpointHeader}>
                  <View style={styles.daysBadge}>
                    <Text style={styles.daysText}>{cp.at_days}d</Text>
                  </View>
                  <Text style={styles.checkpointCheck}>{cp.check}</Text>
                </View>
                {cp.expected && (
                  <Text muted style={styles.checkpointDetail}>
                    <Text style={{ fontWeight: "600" }}>Expected: </Text>
                    {cp.expected}
                  </Text>
                )}
                {cp.action_if_missed && (
                  <Text muted style={styles.checkpointDetail}>
                    <Text style={{ fontWeight: "600" }}>If missed: </Text>
                    {cp.action_if_missed}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </ReportSection>
      )}

      {indicators.length > 0 && (
        <ReportSection title="Measurable Indicators">
          <Text muted style={{ marginBottom: spacing.sm }}>
            Track these signs to confirm your program is working:
          </Text>
          <View style={{ gap: spacing.xs }}>
            {indicators.map((ind, i) => (
              <Text key={i} muted>
                • {ind}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.profileRow}>
      <Text style={styles.profileLabel}>{label}</Text>
      <Text muted style={{ flex: 1, textAlign: "right" }}>
        {value}
      </Text>
    </View>
  );
}

function capitalize(value: string) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}

const styles = StyleSheet.create({
  profileTable: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    overflow: "hidden",
  },
  profileRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.06)",
    backgroundColor: "rgba(0,0,0,0.015)",
    gap: spacing.sm,
  },
  profileLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  checkpointCard: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.015)",
    gap: spacing.xs,
  },
  checkpointHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  daysBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: colors.deepForest + "18",
    flexShrink: 0,
  },
  daysText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.deepForest,
  },
  checkpointCheck: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1F2937",
    flex: 1,
    lineHeight: 20,
  },
  checkpointDetail: {
    fontSize: 13,
    paddingLeft: 40,
    lineHeight: 18,
  },
});
