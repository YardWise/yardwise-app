import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

export default function ProPlantsTab({ data }) {
  const plants = data?.strategy?.nodes?.plants;
  if (!plants) return null;

  const diag = plants.diagnostic ?? {};
  const exec = plants.execution ?? {};
  const recommendations: any[] = exec.recommendations ?? [];
  const landscapeTips: string[] = exec.landscape_tips ?? [];

  return (
    <View style={{ gap: spacing.md }}>
      <ReportSection title="Plant Suitability">
        <Text muted>
          Recommendations are matched to your soil pH ({diag.soil_ph ?? "—"}),
          texture ({diag.texture_display ?? "—"}), and drainage profile.
        </Text>
      </ReportSection>

      {recommendations.length > 0 && (
        <ReportSection title="Recommended Plants">
          <View style={{ gap: spacing.sm }}>
            {recommendations.map((rec, i) => (
              <View key={i} style={styles.plantCard}>
                <Text style={styles.plantName}>{rec.plant}</Text>
                {rec.reason && (
                  <Text muted style={styles.plantReason}>
                    {rec.reason}
                  </Text>
                )}
                {rec.notes && (
                  <Text
                    muted
                    style={[styles.plantReason, { fontStyle: "italic" }]}
                  >
                    {rec.notes}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </ReportSection>
      )}

      {landscapeTips.length > 0 && (
        <ReportSection title="Landscape Tips">
          <View style={{ gap: spacing.sm }}>
            {landscapeTips.map((tip, i) => (
              <Text key={i} muted>
                • {tip}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  plantCard: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    padding: 14,
    gap: 5,
    backgroundColor: "rgba(0,0,0,0.015)",
  },
  plantName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
  plantReason: {
    fontSize: 13,
  },
});
