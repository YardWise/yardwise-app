import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { Text } from "../../UI/Text";
import { ReportSection } from "../ReportSection";

function gradeColor(grade: string) {
  switch (grade?.toUpperCase()) {
    case "A":
      return "#15803D";
    case "B":
      return colors.deepForest;
    case "C":
      return colors.warn;
    case "D":
    case "F":
      return colors.error;
    default:
      return colors.muted;
  }
}

export default function ProOverviewTab({ data }) {
  const geocode = data?.diagnostic?.geocode ?? {};
  const soilScore = data?.scores?.soil ?? {};
  const confidence = data?.scores?.confidence ?? {};
  const grass = data?.strategy?.nodes?.grass;
  const pedon = data?.metadata?.pedon_availability?.available ?? {};
  const score = soilScore.score;
  const grade = soilScore.grade;
  const color = gradeColor(grade);

  const userContext = data?.diagnostic?.user_context ?? {};
  const grassName = grass?.diagnostic?.recommended_type;

  const dataSources: any[] = confidence.data_sources ?? [];
  const hasFieldSample =
    pedon.available ||
    dataSources.some((s: any) => s.type === "field_sample");
  const hasNationalDb = dataSources.some((s: any) => s.type === "national_db");

  return (
    <View style={{ gap: spacing.md }}>
      <ReportSection title="Soil Health Score">
        <View style={styles.scoreRow}>
          <View style={[styles.scoreBadge, { borderColor: color }]}>
            <Text style={[styles.scoreNumber, { color }]}>{score ?? "—"}</Text>
            <Text style={[styles.scoreMax, { color }]}>/100</Text>
          </View>
          <View style={styles.scoreInfo}>
            <View style={[styles.gradePill, { backgroundColor: color + "18" }]}>
              <Text style={[styles.gradeText, { color }]}>{grade ?? "—"}</Text>
            </View>
            <Text muted style={{ marginTop: spacing.xs }}>
              Reflects texture, drainage, organic matter, pH, and slope.
            </Text>
          </View>
        </View>
      </ReportSection>

      <ReportSection title="Report Details">
        <View style={{ gap: spacing.xs }}>
          <Text>
            <Text style={{ fontWeight: "600" }}>Address: </Text>
            <Text muted>{geocode.formatted}</Text>
          </Text>
          {grassName && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Grass type: </Text>
              <Text muted>{grassName}</Text>
            </Text>
          )}
          {userContext.lawn_stage && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Lawn stage: </Text>
              <Text muted>{capitalize(userContext.lawn_stage)}</Text>
            </Text>
          )}
          {userContext.primary_goal && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Primary goal: </Text>
              <Text muted>{capitalize(userContext.primary_goal)}</Text>
            </Text>
          )}
        </View>
      </ReportSection>

      <ReportSection title="Data Quality">
        {confidence.score != null && (
          <View style={styles.confidenceRow}>
            <View style={styles.confidenceBadge}>
              <Text style={styles.confidenceScore}>{confidence.score}</Text>
              <Text style={styles.confidenceMax}>/100</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "600" }}>Analysis confidence</Text>
              {confidence.data_quality && (
                <Text muted style={{ marginTop: 2 }}>
                  Based on {confidence.data_quality} soil measurements
                </Text>
              )}
            </View>
          </View>
        )}

        <View style={styles.verifiedList}>
          {hasNationalDb && (
            <VerifiedRow label="National soil survey database" />
          )}
          {hasFieldSample && (
            <VerifiedRow label="Field-collected soil sample cross-reference" />
          )}
          {geocode.formatted && (
            <VerifiedRow label="Rooftop-precision address geocoding" />
          )}
        </View>
      </ReportSection>
    </View>
  );
}

function VerifiedRow({ label }: { label: string }) {
  return (
    <View style={styles.verifiedRow}>
      <Text style={styles.verifiedCheck}>✓</Text>
      <Text muted style={{ flex: 1 }}>{label}</Text>
    </View>
  );
}

function capitalize(value: string) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}


const styles = StyleSheet.create({
  scoreRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    paddingVertical: 8,
  },
  scoreBadge: {
    width: 90,
    height: 88,
    borderRadius: 44,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    flexShrink: 0,
  },
  scoreNumber: {
    fontSize: 30,
    fontWeight: "700",
  },
  scoreMax: {
    fontSize: 13,
    fontWeight: "500",
    alignSelf: "flex-end",
    marginBottom: 13,
  },
  scoreInfo: {
    flex: 1,
    gap: 6,
  },
  gradePill: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  gradeText: {
    fontSize: 15,
    fontWeight: "700",
  },
  confidenceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: spacing.sm,
  },
  confidenceBadge: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: colors.deepForest + "12",
    borderWidth: 1,
    borderColor: colors.deepForest + "30",
  },
  confidenceScore: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.deepForest,
  },
  confidenceMax: {
    fontSize: 12,
    fontWeight: "500",
    color: colors.deepForest,
    marginBottom: 3,
  },
  verifiedList: {
    gap: 6,
  },
  verifiedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  verifiedCheck: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.deepForest,
  },
});
