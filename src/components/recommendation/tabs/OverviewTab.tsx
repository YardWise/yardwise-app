import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

export default function OverviewTab({ data }) {
  const { geocode, scores, recommendations } = data;

  const soilScore = scores?.soil ?? {};
  const grass = recommendations?.grass ?? {};
  const amendments = recommendations?.amendments ?? {};

  return (
    <View style={{ gap: spacing.xl }}>
      
      <ReportSection title="Summary">
        <Text muted>{geocode?.formatted}</Text>
      </ReportSection>

      <ReportSection title="Soil Score">
        <Text muted>Score: {soilScore.score ?? "N/A"}</Text>
        <Text muted>Grade: {soilScore.grade ?? "N/A"}</Text>
      </ReportSection>

      <ReportSection title="Grass Fit">
        <Text muted>
          Recommended: {grass.recommended?.length ? grass.recommended.join(", ") : "None"}
        </Text>
        <Text muted>
          Avoid: {grass.avoid?.length ? grass.avoid.join(", ") : "None"}
        </Text>
      </ReportSection>

      <ReportSection title="Amendments">
        <Text muted>
          Recommended: {amendments.recommended?.length ? amendments.recommended.join(", ") : "None"}
        </Text>
      </ReportSection>

    </View>
  );
}
