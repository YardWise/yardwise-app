import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

export default function GrassTab({ data }) {
  const grass = data?.recommendations?.grass ?? {};

  return (
    <View style={{ gap: spacing.xl }}>

      <ReportSection title="Recommended Grass Types">
        {grass?.recommended?.length ? (
          grass.recommended.map((g, idx) => (
            <Text key={idx} muted>• {g}</Text>
          ))
        ) : (
          <Text muted>No grass recommendations available.</Text>
        )}
      </ReportSection>

      <ReportSection title="Grass Types to Avoid">
        {grass?.avoid?.length ? (
          grass.avoid.map((g, idx) => (
            <Text key={idx} muted>• {g}</Text>
          ))
        ) : (
          <Text muted>No avoid list.</Text>
        )}
      </ReportSection>

    </View>
  );
}
