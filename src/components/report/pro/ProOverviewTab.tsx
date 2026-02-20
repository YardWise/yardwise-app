import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

function gradeColor(grade: string) {
  switch (grade?.toLowerCase()) {
    case "excellent":
      return "#15803D";
    case "good":
      return colors.deepForest;
    case "fair":
      return colors.warn;
    case "poor":
      return colors.error;
    default:
      return colors.muted;
  }
}

export default function ProOverviewTab({ data }) {
  const geocode = data?.geocode ?? {};
  const soilScore = data?.scores?.soil ?? {};
  const confidence = data?.scores?.confidence ?? {};
  const grass = data?.recommendations?.grass;
  const pedon = data?.pedonAvailability?.available ?? {};

  const score = soilScore.score;
  const grade = soilScore.grade;
  const color = gradeColor(grade);

  const grassName = grass?.strategy?.grass?.type;
  const grassConfidence = grass?.summary?.confidence;
  const grassBasis: string[] = grass?.summary?.basis ?? [];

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
              Reflects texture, drainage, rooting depth, organic matter, and slope.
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
              <Text muted>
                {grassName}
                {grassConfidence ? ` • ${grassConfidence} confidence` : ""}
              </Text>
            </Text>
          )}
          {grassBasis.length > 0 && (
            <View style={{ marginTop: spacing.xs }}>
              {grassBasis.map((b, i) => (
                <Text key={i} muted style={{ fontStyle: "italic" }}>
                  • {b}
                </Text>
              ))}
            </View>
          )}
        </View>
      </ReportSection>

      <ReportSection title="Data Quality">
        <View style={{ gap: spacing.xs }}>
          {confidence.level && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Confidence: </Text>
              <Text muted>{confidence.level}</Text>
            </Text>
          )}
          {confidence.certainty && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Certainty: </Text>
              <Text muted>{confidence.certainty}</Text>
            </Text>
          )}
          {confidence.source && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Source: </Text>
              <Text muted>{confidence.source}</Text>
            </Text>
          )}
        </View>
        {confidence.reasons?.length > 0 && (
          <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
            {confidence.reasons.map((r, i) => (
              <Text key={i} muted>
                • {r}
              </Text>
            ))}
          </View>
        )}
      </ReportSection>

      {pedon.available && (
        <ReportSection title="Nearby Soil Profile">
          <Text muted>
            A field-collected soil profile was available within 25 km of your
            address, providing higher-accuracy data for this report.
          </Text>
          {pedon.source && (
            <Text muted style={{ marginTop: spacing.xs }}>
              Source: {pedon.source}
              {pedon.confidence ? ` • Confidence: ${pedon.confidence}` : ""}
            </Text>
          )}
        </ReportSection>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  scoreRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    paddingVertical: 8,
  },
  scoreBadge: {
    width: 88,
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
    marginBottom: 5,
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
});
