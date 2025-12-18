import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

export default function WateringTab({ data }) {
  const watering = data?.recommendations?.watering ?? {};

  return (
    <View style={{ gap: spacing.xl }}>

      {/* INTRO */}
      <Text muted>
        Proper watering supports root depth, disease resistance, and long-term
        turf health. The guidance below reflects how water moves through your
        soil and how your lawn responds to moisture over time.
      </Text>

      {/* RECOMMENDED */}
      <ReportSection title="Recommended Watering Practices">
        {watering?.recommended?.length ? (
          watering.recommended.map((item, idx) => (
            <Text key={idx} muted>
              - {item}
            </Text>
          ))
        ) : (
          <Text muted>No watering recommendations available.</Text>
        )}
      </ReportSection>

      {/* AVOID */}
      <ReportSection title="Watering Practices to Avoid">
        {watering?.avoid?.length ? (
          watering.avoid.map((item, idx) => (
            <Text key={idx} muted>
              - {item}
            </Text>
          ))
        ) : (
          <Text muted>No watering cautions available.</Text>
        )}
      </ReportSection>

      {/* NOTES */}
      {watering?.notes?.length > 0 && (
        <ReportSection title="Additional Notes">
          {watering.notes.map((note, idx) => (
            <Text key={idx} muted>
              - {note}
            </Text>
          ))}
        </ReportSection>
      )}

    </View>
  );
}
