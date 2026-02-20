import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

export default function ProFertilizerTab({ data }) {
  const fertNode = data?.strategy?.nodes?.fertilizer;
  if (!fertNode) return null;

  const diag = fertNode.diagnostic ?? {};
  const exec = fertNode.execution ?? {};
  const applications: any[] = exec.applications ?? [];

  return (
    <View style={{ gap: spacing.md }}>
      <ReportSection title="Fertilizer Profile">
        <View style={styles.profileTable}>
          {diag.texture_display && (
            <ProfileRow label="Soil texture" value={diag.texture_display} />
          )}
          {diag.ph_environment && (
            <ProfileRow label="pH environment" value={diag.ph_environment} />
          )}
          {diag.leaching_risk && (
            <ProfileRow label="Leaching risk" value={diag.leaching_risk} />
          )}
        </View>
      </ReportSection>

      <ReportSection title="Annual Nitrogen Plan">
        {exec.hold_reason ? (
          <View style={styles.holdCard}>
            <Text style={styles.holdText}>{exec.hold_reason}</Text>
          </View>
        ) : (
          <View style={{ gap: spacing.xs }}>
            {exec.annual_nitrogen_lbs_per_1000sqft != null && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Annual target: </Text>
                {exec.annual_nitrogen_lbs_per_1000sqft} lbs N / 1,000 sqft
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
        {exec.ph_note && (
          <Text muted style={{ marginTop: spacing.sm }}>
            {exec.ph_note}
          </Text>
        )}
        {exec.leaching_note && (
          <Text muted style={{ marginTop: spacing.xs }}>
            {exec.leaching_note}
          </Text>
        )}
      </ReportSection>

      {applications.length > 0 && (
        <ReportSection title="Application Schedule">
          <View style={{ gap: spacing.sm }}>
            {applications.map((app: any, i: number) => (
              <View key={i} style={styles.appCard}>
                {app.timing && (
                  <Text style={styles.appTiming}>{app.timing}</Text>
                )}
                {app.rate && (
                  <Text muted style={{ marginTop: 4, fontSize: 13 }}>
                    Rate: {app.rate}
                  </Text>
                )}
                {app.product && (
                  <Text muted style={{ fontSize: 13 }}>
                    Product: {app.product}
                  </Text>
                )}
                {app.note && (
                  <Text
                    muted
                    style={{ fontSize: 13, fontStyle: "italic", marginTop: 4 }}
                  >
                    {app.note}
                  </Text>
                )}
              </View>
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
  appCard: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.07)",
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.015)",
  },
  appTiming: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
});
