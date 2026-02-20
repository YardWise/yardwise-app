import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

export default function ProNutrientsTab({ data }) {
  const nutrients = data?.recommendations?.nutrients;
  if (!nutrients) return null;

  const {
    needs = [],
    warnings = [],
    notes = [],
    inferred,
    certainty,
    source,
  } = nutrients;

  return (
    <View style={{ gap: spacing.md }}>
      <ReportSection title="Nutrient Overview">
        <Text muted>
          Nutrient guidance reflects verified soil characteristics and turf
          behavior for your location.
        </Text>
        {(certainty || source) && (
          <Text muted style={{ marginTop: spacing.xs }}>
            {certainty ? `Certainty: ${certainty}` : ""}
            {source ? ` • Source: ${source}` : ""}
          </Text>
        )}
        {inferred && (
          <Text muted style={{ marginTop: spacing.sm }}>
            Based on soil texture
            {inferred.texture ? ` (${inferred.texture})` : ""}
            {inferred.drainage ? ` and drainage (${inferred.drainage})` : ""}.
          </Text>
        )}
      </ReportSection>

      {needs.length > 0 && (
        <ReportSection title="Nutrient Needs">
          <View style={{ gap: spacing.sm }}>
            {needs.map((item, i) => (
              <Text key={i} muted>
                • {item}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {warnings.length > 0 && (
        <ReportSection title="Warnings">
          <View style={{ gap: spacing.sm }}>
            {warnings.map((item, i) => (
              <Text key={i} muted>
                ⚠ {item}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {notes.length > 0 && (
        <ReportSection title="Context Notes">
          <View style={{ gap: spacing.sm }}>
            {notes.map((note, i) => (
              <Text key={i} muted>
                • {note}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}
