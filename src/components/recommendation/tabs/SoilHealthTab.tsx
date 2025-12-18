import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

export default function SoilHealthTab({ data }) {
  const soil = data?.scores?.soil;
  const factors = soil?.factors ?? {};
  const amendments = data?.recommendations?.amendments ?? {};
  const nutrients = data?.recommendations?.nutrients ?? {};

  return (
    <View style={{ gap: spacing.xl }}>

      {/* INTRO / OVERVIEW */}
      <Text muted>
        Soil health reflects how well your soil supports root growth, water
        movement, and nutrient availability. The summary below highlights the
        physical characteristics and practical constraints observed at your
        property.
      </Text>

      {/* SOIL SUMMARY */}
      <ReportSection title="Soil Overview">
        <Text muted>
          Your soil is classified as <Text style={{ fontWeight: "600" }}>silty clay</Text> with{" "}
          <Text style={{ fontWeight: "600" }}>moderately well-drained</Text> conditions and{" "}
          <Text style={{ fontWeight: "600" }}>deep rooting potential</Text>.
          These characteristics support durable turf, but require attention to
          moisture management and compaction.
        </Text>
      </ReportSection>

      {/* KEY CHARACTERISTICS */}
      <ReportSection title="Key Soil Characteristics">
        <Text muted>
          - <Text style={{ fontWeight: "600" }}>Texture:</Text>{" "}
          {factors.texture?.texture ?? "Unknown"} — retains moisture but compacts easily
        </Text>

        <Text muted>
          - <Text style={{ fontWeight: "600" }}>Drainage:</Text>{" "}
          {factors.drainage?.drainage ?? "Unknown"} — avoids standing water but may stay wet after heavy rain
        </Text>

        <Text muted>
          - <Text style={{ fontWeight: "600" }}>Rooting depth:</Text>{" "}
          ~{factors.rootDepth?.depth_cm ?? "—"} cm — supports deep roots and drought resilience
        </Text>

        <Text muted>
          - <Text style={{ fontWeight: "600" }}>Organic matter:</Text>{" "}
          {factors.organicMatter?.measured
            ? `${factors.organicMatter.measured}%`
            : `${factors.organicMatter?.inferredLevel ?? "Unknown"} (inferred)`} — benefits from regular organic inputs
        </Text>

        <Text muted>
          - <Text style={{ fontWeight: "600" }}>Slope:</Text>{" "}
          ~{factors.slope?.percent ?? "—"}% — minimal runoff, irrigation timing matters
        </Text>
      </ReportSection>

      {/* SOIL IMPROVEMENT */}
      <ReportSection title="Soil Improvement Guidance">
        {amendments?.recommended?.length > 0 && (
          <>
            <Text muted style={{ marginBottom: spacing.xs }}>
              Recommended practices:
            </Text>

            {amendments.recommended.map((item, idx) => (
              <Text key={idx} muted>
                - {formatLabel(item)}
              </Text>
            ))}
          </>
        )}

        {amendments?.avoid?.length > 0 && (
          <>
            <Text muted style={{ marginTop: spacing.md, marginBottom: spacing.xs }}>
              Practices to avoid:
            </Text>

            {amendments.avoid.map((item, idx) => (
              <Text key={idx} muted>
                - {formatLabel(item)}
              </Text>
            ))}
          </>
        )}
      </ReportSection>

      {/* PRACTICAL CONSTRAINTS */}
      <ReportSection title="Important Considerations">
        <Text muted>
          - Clay-based soils compact easily under repeated traffic
        </Text>
        <Text muted>
          - Overwatering increases disease risk and shallow rooting
        </Text>
        <Text muted>
          - Drainage affects timing more than grass selection
        </Text>
      </ReportSection>

    </View>
  );
}

/**
 * Converts snake_case keys into readable labels
 * e.g. "sand_topdressing" → "Sand topdressing"
 */
function formatLabel(value: string) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
