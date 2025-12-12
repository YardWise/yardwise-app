import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

export default function SoilTab({ data }) {
  const soilScore = data?.scores?.soil ?? {};
  const soil = data?.recommendations?.soil ?? {};

  return (
    <View style={{ gap: spacing.xl }}>

      <ReportSection title="Soil Score">
        <Text muted>Score: {soilScore.score ?? "N/A"}</Text>
        <Text muted>Grade: {soilScore.grade ?? "N/A"}</Text>
        <Text muted>Confidence: {soilScore.confidence ?? "N/A"}</Text>
      </ReportSection>

      {soil?.insights?.length > 0 && (
        <ReportSection title="Insights">
          {soil.insights.map((item, idx) => (
            <Text key={idx} muted>• {item}</Text>
          ))}
        </ReportSection>
      )}

    </View>
  );
}
