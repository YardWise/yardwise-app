import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

export default function ProNutrientsTab({ data }) {
  const nutrients = data?.strategy?.nodes?.nutrients;
  if (!nutrients) return null;

  const diag = nutrients.diagnostic ?? {};
  const exec = nutrients.execution ?? {};

  const blockedNutrients: string[] = diag.blocked_nutrients ?? [];
  const activeLimitations: any[] = diag.active_limitations ?? [];
  const warnings: string[] = exec.warnings ?? [];
  const priorityActions: string[] = exec.priority_actions ?? [];

  return (
    <View style={{ gap: spacing.md }}>
      <ReportSection title="Nutrient Environment">
        <View style={styles.profileTable}>
          {diag.ph_environment && (
            <ProfileRow label="pH environment" value={diag.ph_environment} />
          )}
          {diag.leaching_risk && (
            <ProfileRow label="Leaching risk" value={diag.leaching_risk} />
          )}
        </View>

        {blockedNutrients.length > 0 && (
          <View style={{ marginTop: spacing.sm }}>
            <Text style={{ fontWeight: "600", marginBottom: spacing.xs }}>
              Blocked nutrients
            </Text>
            <View style={styles.pillRow}>
              {blockedNutrients.map((n, i) => (
                <View key={i} style={styles.blockedPill}>
                  <Text style={styles.blockedPillText}>{n}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ReportSection>

      {activeLimitations.length > 0 && (
        <ReportSection title="Active Limitations">
          <View style={{ gap: spacing.sm }}>
            {activeLimitations.map((lim, i) => (
              <View key={i} style={styles.limitationCard}>
                <Text style={styles.limitationLabel}>{lim.label}</Text>
                {lim.effect && (
                  <Text muted style={{ marginTop: 4, fontSize: 13 }}>
                    {lim.effect}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </ReportSection>
      )}

      <ReportSection title="Nitrogen Plan">
        {exec.hold_reason ? (
          <View style={styles.holdCard}>
            <Text style={styles.holdText}>{exec.hold_reason}</Text>
          </View>
        ) : (
          <View style={{ gap: spacing.xs }}>
            {exec.annual_nitrogen_target != null && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Annual N target: </Text>
                {exec.annual_nitrogen_target} lbs N / 1,000 sqft
              </Text>
            )}
            <Text muted>
              <Text style={{ fontWeight: "600" }}>Phosphorus: </Text>
              {exec.phosphorus_indicated ? "Indicated" : "Not indicated"}
            </Text>
            <Text muted>
              <Text style={{ fontWeight: "600" }}>Potassium: </Text>
              {exec.potassium_indicated ? "Indicated" : "Not indicated"}
            </Text>
          </View>
        )}
      </ReportSection>

      {warnings.length > 0 && (
        <ReportSection title="Warnings">
          <View style={{ gap: spacing.xs }}>
            {warnings.map((w, i) => (
              <Text key={i} muted>
                ⚠ {w}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {priorityActions.length > 0 && (
        <ReportSection title="Priority Actions">
          <View style={{ gap: spacing.xs }}>
            {priorityActions.map((a, i) => (
              <Text key={i} muted>
                • {a}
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
      <Text muted style={{ textTransform: "capitalize" }}>
        {value}
      </Text>
    </View>
  );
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
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  blockedPill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: colors.error + "14",
  },
  blockedPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.error,
    textTransform: "capitalize",
  },
  limitationCard: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.07)",
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.015)",
  },
  limitationLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
  holdCard: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: colors.warn + "12",
    borderWidth: 1,
    borderColor: colors.warn + "30",
  },
  holdText: {
    fontSize: 13,
    color: "#92400E",
  },
});
