import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

function FactorRow({
  label,
  value,
  score,
}: {
  label: string;
  value: string;
  score?: number;
}) {
  return (
    <View style={styles.factorRow}>
      <View style={styles.factorLeft}>
        <Text style={styles.factorLabel}>{label}</Text>
        <Text muted>{value}</Text>
      </View>
      {score != null && (
        <View style={styles.scoreChip}>
          <Text style={styles.scoreText}>{score}</Text>
        </View>
      )}
    </View>
  );
}

export default function ProSoilTab({ data }) {
  const soilScore = data?.scores?.soil ?? {};
  const factors = soilScore.factors ?? {};
  const penalties = factors.penalties ?? {};

  const hasPenalties =
    (penalties.restrictiveLayer ?? 0) > 0 ||
    (penalties.mottling ?? 0) > 0 ||
    (penalties.urban ?? 0) > 0;

  return (
    <View style={{ gap: spacing.md }}>
      <Text muted>
        Each factor below contributed directly to your overall soil health
        score. Higher point values reflect more favorable conditions.
      </Text>

      <ReportSection title="Soil Factor Breakdown">
        <View style={styles.table}>
          {factors.texture && (
            <FactorRow
              label="Texture"
              value={factors.texture.texture}
              score={factors.texture.score}
            />
          )}
          {factors.drainage && (
            <FactorRow
              label="Drainage"
              value={factors.drainage.drainage}
              score={factors.drainage.score}
            />
          )}
          {factors.rootDepth && (
            <FactorRow
              label="Root Depth"
              value={`${factors.rootDepth.depth_cm} cm`}
              score={factors.rootDepth.score}
            />
          )}
          {factors.organicMatter && (
            <FactorRow
              label="Organic Matter"
              value={
                factors.organicMatter.measured != null
                  ? `${factors.organicMatter.measured}% — ${factors.organicMatter.inferredLevel}`
                  : factors.organicMatter.inferredLevel ?? "—"
              }
              score={factors.organicMatter.score}
            />
          )}
          {factors.slope && (
            <FactorRow
              label="Slope"
              value={`${factors.slope.percent}%`}
              score={factors.slope.score}
            />
          )}
        </View>

        <View style={styles.totalRow}>
          <Text style={{ fontWeight: "600" }}>Total Score</Text>
          <Text style={{ fontWeight: "700", fontSize: 16 }}>
            {soilScore.score} / 100 — {soilScore.grade}
          </Text>
        </View>
      </ReportSection>

      {hasPenalties && (
        <ReportSection title="Score Deductions">
          <Text muted style={{ marginBottom: spacing.sm }}>
            The following conditions reduced your score:
          </Text>
          <View style={{ gap: spacing.xs }}>
            {(penalties.restrictiveLayer ?? 0) > 0 && (
              <Text muted>
                • Restrictive layer: −{penalties.restrictiveLayer} pts
              </Text>
            )}
            {(penalties.mottling ?? 0) > 0 && (
              <Text muted>• Mottling: −{penalties.mottling} pts</Text>
            )}
            {(penalties.urban ?? 0) > 0 && (
              <Text muted>
                • Urban soil degradation: −{penalties.urban} pts
              </Text>
            )}
          </View>
        </ReportSection>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  table: {
    marginTop: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    overflow: "hidden",
  },
  factorRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.06)",
    backgroundColor: "rgba(0,0,0,0.015)",
  },
  factorLeft: {
    flex: 1,
    gap: 3,
  },
  factorLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
  scoreChip: {
    minWidth: 40,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: colors.deepForest + "14",
    alignItems: "center",
  },
  scoreText: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.deepForest,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 14,
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.1)",
  },
});
