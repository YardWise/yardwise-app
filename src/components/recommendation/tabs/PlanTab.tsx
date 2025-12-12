import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

export default function PlanTab({ data }) {
  const watering = data?.recommendations?.watering ?? {};
  const seasonal = data?.recommendations?.seasonal ?? {};
  const amendments = data?.recommendations?.amendments ?? {};

  return (
    <View style={{ gap: spacing.xl }}>

      <ReportSection title="Watering">
        {watering?.recommended?.length ? (
          watering.recommended.map((w, idx) => (
            <Text key={idx} muted>• {w}</Text>
          ))
        ) : (
          <Text muted>No watering data available.</Text>
        )}
      </ReportSection>

      {seasonal?.tasks?.length > 0 && (
        <ReportSection title="Seasonal Tasks">
          {seasonal.tasks.map((task, idx) => (
            <Text key={idx} muted>• {task}</Text>
          ))}
        </ReportSection>
      )}

      <ReportSection title="Amendments">
        {amendments?.recommended?.length ? (
          amendments.recommended.map((a, idx) => (
            <Text key={idx} muted>• {a}</Text>
          ))
        ) : (
          <Text muted>No amendment recommendations.</Text>
        )}
      </ReportSection>

    </View>
  );
}
