import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

function capitalize(val: string) {
  if (!val) return val;
  return val.charAt(0).toUpperCase() + val.slice(1).replace(/_/g, " ");
}

export default function NutrientsTab({ data }) {
  const nutrients = data?.domain_behaviors?.nutrient_behavior ?? {};
  const blockedNutrients: string[] = nutrients.blocked_nutrients ?? [];

  if (!nutrients.nutrient_availability_summary && !nutrients.ph_environment)
    return null;

  return (
    <View style={{ gap: spacing.md }}>
      <Text muted>
        Soil chemistry determines which nutrients are available to your grass
        roots. pH and organic matter are the primary drivers.
      </Text>

      <ReportSection title="Nutrient Profile">
        <View style={{ gap: spacing.xs }}>
          {nutrients.ph_environment && (
            <Text>
              <Text style={{ fontWeight: "600" }}>pH environment: </Text>
              <Text muted>{capitalize(nutrients.ph_environment)}</Text>
            </Text>
          )}
          {nutrients.ph_value != null && (
            <Text>
              <Text style={{ fontWeight: "600" }}>pH: </Text>
              <Text muted>{nutrients.ph_value}</Text>
            </Text>
          )}
          {nutrients.cation_exchange && (
            <Text>
              <Text style={{ fontWeight: "600" }}>
                Cation exchange capacity:{" "}
              </Text>
              <Text muted>{capitalize(nutrients.cation_exchange)}</Text>
            </Text>
          )}
          {nutrients.leaching_risk && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Leaching risk: </Text>
              <Text muted>{capitalize(nutrients.leaching_risk)}</Text>
            </Text>
          )}
          {nutrients.organic_matter_class && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Organic matter: </Text>
              <Text muted>{capitalize(nutrients.organic_matter_class)}</Text>
            </Text>
          )}
        </View>
      </ReportSection>

      {blockedNutrients.length > 0 && (
        <ReportSection title="Blocked Nutrients">
          <Text muted style={{ marginBottom: spacing.xs }}>
            The following nutrients are chemically unavailable due to soil pH:
          </Text>
          <View style={{ gap: spacing.xs }}>
            {blockedNutrients.map((n, i) => (
              <Text key={i} muted>
                • {capitalize(n)}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {nutrients.nutrient_availability_summary && (
        <ReportSection title="Availability Summary">
          <Text muted>{nutrients.nutrient_availability_summary}</Text>
        </ReportSection>
      )}

      {nutrients.organic_matter_note && (
        <ReportSection title="Organic Matter">
          <Text muted>{nutrients.organic_matter_note}</Text>
        </ReportSection>
      )}
    </View>
  );
}
