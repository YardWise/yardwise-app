import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

function severityColor(severity: string) {
  switch (severity) {
    case "high":
      return colors.error;
    case "medium":
      return colors.warn;
    case "low":
      return colors.deepForest;
    default:
      return colors.muted;
  }
}

function FactorRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.factorRow}>
      <Text style={styles.factorLabel}>{label}</Text>
      <Text muted style={styles.factorValue}>
        {value}
      </Text>
    </View>
  );
}

export default function ProSoilTab({ data }) {
  const soilSummary = data?.diagnostic?.soil_summary ?? {};
  const limitations: any[] = data?.diagnostic?.primary_limitations ?? [];
  const soilScore = data?.scores?.soil ?? {};

  return (
    <View style={{ gap: spacing.md }}>
      <ReportSection title="Soil Profile">
        <Text muted style={{ marginBottom: spacing.sm }}>
          {soilSummary.mapunit_name ?? "Soil characteristics for this location."}
        </Text>
        <View style={styles.table}>
          {soilSummary.texture_display && (
            <FactorRow label="Texture" value={soilSummary.texture_display} />
          )}
          {soilSummary.drainage && (
            <FactorRow label="Drainage" value={soilSummary.drainage} />
          )}
          {soilSummary.ph != null && (
            <FactorRow label="pH" value={`${soilSummary.ph}`} />
          )}
          {soilSummary.organic_matter_level && (
            <FactorRow
              label="Organic Matter"
              value={soilSummary.organic_matter_level}
            />
          )}
          {soilSummary.slope_percent != null && (
            <FactorRow label="Slope" value={`${soilSummary.slope_percent}%`} />
          )}
        </View>

        {soilSummary.ph_environment && (
          <Text muted style={{ marginTop: spacing.sm }}>
            {soilSummary.ph_environment}
          </Text>
        )}
        {soilSummary.drainage_behavior && (
          <Text muted style={{ marginTop: spacing.xs }}>
            {soilSummary.drainage_behavior}
          </Text>
        )}
      </ReportSection>

      {limitations.length > 0 && (
        <ReportSection title="Active Limitations">
          <Text muted style={{ marginBottom: spacing.sm }}>
            These conditions are limiting lawn performance at this location.
          </Text>
          <View style={{ gap: spacing.sm }}>
            {limitations.map((lim, i) => (
              <View key={i} style={styles.limitationCard}>
                <View style={styles.limitationHeader}>
                  <Text style={styles.limitationLabel}>{lim.label}</Text>
                  <View
                    style={[
                      styles.severityBadge,
                      {
                        backgroundColor:
                          severityColor(lim.severity) + "18",
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.severityText,
                        { color: severityColor(lim.severity) },
                      ]}
                    >
                      {lim.severity}
                    </Text>
                  </View>
                </View>
                {lim.cause && (
                  <Text muted style={styles.limitationDetail}>
                    <Text style={{ fontWeight: "600" }}>Cause: </Text>
                    {lim.cause}
                  </Text>
                )}
                {lim.effect && (
                  <Text muted style={styles.limitationDetail}>
                    <Text style={{ fontWeight: "600" }}>Effect: </Text>
                    {lim.effect}
                  </Text>
                )}
                {lim.data_basis && (
                  <Text
                    muted
                    style={[styles.limitationDetail, { fontStyle: "italic" }]}
                  >
                    Basis: {lim.data_basis}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </ReportSection>
      )}

      <ReportSection title="Soil Health Score">
        <View style={styles.scoreRow}>
          <Text style={styles.scoreValue}>{soilScore.score ?? "—"} / 100</Text>
          {soilScore.grade && (
            <Text muted style={{ marginLeft: spacing.sm }}>
              Grade: {soilScore.grade}
            </Text>
          )}
        </View>
        {(soilScore.limitation_count ?? 0) > 0 && (
          <Text muted style={{ marginTop: spacing.xs }}>
            {soilScore.limitation_count} active limitation
            {soilScore.limitation_count !== 1 ? "s" : ""} identified.
          </Text>
        )}
      </ReportSection>
    </View>
  );
}

const styles = StyleSheet.create({
  table: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    overflow: "hidden",
  },
  factorRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.06)",
    backgroundColor: "rgba(0,0,0,0.015)",
  },
  factorLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
  factorValue: {
    flex: 1,
    textAlign: "right",
  },
  limitationCard: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    padding: 14,
    gap: spacing.xs,
    backgroundColor: "rgba(0,0,0,0.015)",
  },
  limitationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  limitationLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    flex: 1,
    marginRight: 8,
  },
  limitationDetail: {
    fontSize: 13,
  },
  severityBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  severityText: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  scoreRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  scoreValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
  },
});
