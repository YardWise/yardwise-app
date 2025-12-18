import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

export default function GrassTab({ data }) {
  const grass = data?.recommendations?.grass ?? {};

  return (
    <View style={{ gap: spacing.xl }}>

      {/* INTRO */}
      <Text muted>
        Grass performance is influenced by climate, root depth, and soil structure.
        Based on the conditions observed at your property, the guidance below
        reflects grass types most likely to perform reliably.
      </Text>

      {/* NOTES / CONSIDERATIONS */}
      {grass?.notes?.length > 0 && (
        <ReportSection title="Key Considerations">
          {grass.notes.map((note, idx) => (
            <Text key={idx} muted>
              - {note}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* RECOMMENDED */}
      <ReportSection title="Well-Suited Grass Types">
        {grass?.recommended?.length ? (
          grass.recommended.map((g, idx) => (
            <Text key={idx} muted>
              - {formatGrassName(g)}
            </Text>
          ))
        ) : (
          <Text muted>No grass recommendations available.</Text>
        )}
      </ReportSection>

      {/* AVOID */}
      <ReportSection title="Grasses That May Struggle">
        <Text muted style={{ marginBottom: spacing.sm }}>
          For these same reasons, some grass types may struggle to establish or
          persist under current conditions.
        </Text>

        {grass?.avoid?.length ? (
          grass.avoid.map((g, idx) => (
            <Text key={idx} muted>
              - {formatGrassName(g)}
            </Text>
          ))
        ) : (
          <Text muted>No avoid list.</Text>
        )}
      </ReportSection>

    </View>
  );
}

/**
 * Optional helper to make data-friendly keys read nicely
 * "kentucky_bluegrass" → "Kentucky Bluegrass"
 */
function formatGrassName(value: string) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
