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

  const grassName = grass?.diagnostic?.recommended_type;
  const grassSource = grass?.diagnostic?.source;
  const grassRationale = grass?.diagnostic?.rationale;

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
              <Text muted>
                {grassName}
                {grassSource ? ` • ${humanizeSource(grassSource)}` : ""}
              </Text>
            </Text>
          )}
          {grassRationale && (
            <Text muted style={{ fontStyle: "italic", marginTop: spacing.xs }}>
              {grassRationale}
            </Text>
          )}
        </View>
      </ReportSection>

      <ReportSection title="Data Quality">
        <View style={{ gap: spacing.xs }}>
          {confidence.level && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Confidence: </Text>
              <Text muted>{formatLabel(confidence.level)}</Text>
            </Text>
          )}
          {confidence.data_quality && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Data quality: </Text>
              <Text muted>{confidence.data_quality}</Text>
            </Text>
          )}
          {Array.isArray(confidence.data_sources) &&
            confidence.data_sources.length > 0 && (
              <Text>
                <Text style={{ fontWeight: "600" }}>Sources: </Text>
                <Text muted>
                  {confidence.data_sources.map((s: any) => s.name).join(", ")}
                </Text>
              </Text>
            )}
        </View>
        {confidence.notes?.length > 0 && (
          <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
            {confidence.notes.map((r: string, i: number) => (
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
            A field-collected soil profile was available near your address,
            providing higher-accuracy data for this report.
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

function humanizeSource(source: string) {
  if (source === "user_provided") return "confirmed by you";
  if (source === "detected") return "auto-detected";
  return source.replace(/_/g, " ");
}

function formatLabel(value: string) {
  return value ? value.replace(/_/g, " ") : value;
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
});
