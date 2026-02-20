import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

function capitalize(val: string) {
  if (!val) return val;
  return val.charAt(0).toUpperCase() + val.slice(1).replace(/_/g, " ");
}

export default function SoilHealthTab({ data }) {
  const soil = data?.soil_summary ?? {};
  const compaction = data?.domain_behaviors?.compaction_behavior ?? {};

  return (
    <View style={{ gap: spacing.md }}>
      <Text muted>
        Your soil characteristics influence how water moves, how roots develop,
        and how resilient your lawn is to stress.
      </Text>

      <ReportSection title="Soil Classification">
        <View style={{ gap: spacing.xs }}>
          {soil.texture_display && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Texture: </Text>
              <Text muted>{soil.texture_display}</Text>
            </Text>
          )}
          {soil.texture_class && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Texture class: </Text>
              <Text muted>{capitalize(soil.texture_class)}</Text>
            </Text>
          )}
          {soil.mapunit_name && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Soil unit: </Text>
              <Text muted>{soil.mapunit_name}</Text>
            </Text>
          )}
          {soil.slope_percent != null && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Slope: </Text>
              <Text muted>{soil.slope_percent}%</Text>
            </Text>
          )}
        </View>
      </ReportSection>

      <ReportSection title="Drainage">
        {soil.drainage && (
          <Text>
            <Text style={{ fontWeight: "600" }}>Drainage class: </Text>
            <Text muted>{capitalize(soil.drainage)}</Text>
          </Text>
        )}
        {soil.drainage_behavior && (
          <Text muted style={{ marginTop: spacing.xs }}>
            {soil.drainage_behavior}
          </Text>
        )}
      </ReportSection>

      <ReportSection title="Soil Chemistry">
        <View style={{ gap: spacing.xs }}>
          {soil.ph != null && (
            <Text>
              <Text style={{ fontWeight: "600" }}>pH: </Text>
              <Text muted>{soil.ph}</Text>
            </Text>
          )}
          {soil.ph_environment && (
            <Text muted>{soil.ph_environment}</Text>
          )}
          {soil.organic_matter_level && (
            <Text style={{ marginTop: spacing.xs }}>
              <Text style={{ fontWeight: "600" }}>Organic matter: </Text>
              <Text muted>{capitalize(soil.organic_matter_level)}</Text>
            </Text>
          )}
        </View>
      </ReportSection>

      {(compaction.compaction_risk || compaction.explanation) && (
        <ReportSection title="Compaction & Structure">
          <View style={{ gap: spacing.xs }}>
            {compaction.compaction_risk && (
              <Text>
                <Text style={{ fontWeight: "600" }}>Compaction risk: </Text>
                <Text muted>{capitalize(compaction.compaction_risk)}</Text>
              </Text>
            )}
            {compaction.rooting_impact && (
              <Text>
                <Text style={{ fontWeight: "600" }}>Rooting impact: </Text>
                <Text muted>{capitalize(compaction.rooting_impact)}</Text>
              </Text>
            )}
            {compaction.aeration_sensitivity && (
              <Text>
                <Text style={{ fontWeight: "600" }}>
                  Aeration sensitivity:{" "}
                </Text>
                <Text muted>{capitalize(compaction.aeration_sensitivity)}</Text>
              </Text>
            )}
          </View>
          {compaction.primary_cause && (
            <Text muted style={{ marginTop: spacing.sm }}>
              {compaction.primary_cause}
            </Text>
          )}
          {compaction.explanation && (
            <Text muted style={{ marginTop: spacing.xs }}>
              {compaction.explanation}
            </Text>
          )}
        </ReportSection>
      )}
    </View>
  );
}
