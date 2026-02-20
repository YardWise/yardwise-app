import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

function capitalize(val: string) {
  if (!val) return val;
  return val.charAt(0).toUpperCase() + val.slice(1).replace(/_/g, " ");
}

export default function GrowthTab({ data }) {
  const growth = data?.domain_behaviors?.growth_behavior ?? {};
  const establishment = data?.domain_behaviors?.establishment_behavior ?? {};
  const limitingFactors: string[] = growth.growth_limiting_factors ?? [];

  return (
    <View style={{ gap: spacing.md }}>
      <Text muted>
        Growth and establishment conditions reflect the current state of your
        soil and season.
      </Text>

      {(growth.growth_potential || growth.explanation) && (
        <ReportSection title="Current Growth Conditions">
          <View style={{ gap: spacing.xs }}>
            {growth.growth_potential && (
              <Text>
                <Text style={{ fontWeight: "600" }}>Growth potential: </Text>
                <Text muted>{capitalize(growth.growth_potential)}</Text>
              </Text>
            )}
            {growth.mowing_demand && (
              <Text>
                <Text style={{ fontWeight: "600" }}>Mowing demand: </Text>
                <Text muted>{capitalize(growth.mowing_demand)}</Text>
              </Text>
            )}
            {growth.recovery_rate && (
              <Text>
                <Text style={{ fontWeight: "600" }}>Recovery rate: </Text>
                <Text muted>{capitalize(growth.recovery_rate)}</Text>
              </Text>
            )}
          </View>
          {growth.explanation && (
            <Text muted style={{ marginTop: spacing.sm }}>
              {growth.explanation}
            </Text>
          )}
          {limitingFactors.length > 0 && (
            <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
              <Text style={{ fontWeight: "600" }}>Limiting factors:</Text>
              {limitingFactors.map((f, i) => (
                <Text key={i} muted>
                  • {capitalize(f)}
                </Text>
              ))}
            </View>
          )}
        </ReportSection>
      )}

      {(establishment.seed_bed_quality || establishment.explanation) && (
        <ReportSection title="Establishment Conditions">
          <View style={{ gap: spacing.xs }}>
            {establishment.seed_bed_quality && (
              <Text>
                <Text style={{ fontWeight: "600" }}>Seedbed quality: </Text>
                <Text muted>{capitalize(establishment.seed_bed_quality)}</Text>
              </Text>
            )}
            {establishment.moisture_consistency && (
              <Text>
                <Text style={{ fontWeight: "600" }}>
                  Moisture consistency:{" "}
                </Text>
                <Text muted>
                  {capitalize(establishment.moisture_consistency)}
                </Text>
              </Text>
            )}
            <Text>
              <Text style={{ fontWeight: "600" }}>Currently favorable: </Text>
              <Text muted>
                {establishment.currently_favorable ? "Yes" : "No"}
              </Text>
            </Text>
          </View>
          {establishment.primary_challenge && (
            <Text muted style={{ marginTop: spacing.sm }}>
              {establishment.primary_challenge}
            </Text>
          )}
          {establishment.optimal_window && (
            <Text muted style={{ marginTop: spacing.xs }}>
              <Text style={{ fontWeight: "600" }}>Optimal window: </Text>
              {establishment.optimal_window}
            </Text>
          )}
          {establishment.explanation && (
            <Text muted style={{ marginTop: spacing.xs }}>
              {establishment.explanation}
            </Text>
          )}
        </ReportSection>
      )}
    </View>
  );
}
