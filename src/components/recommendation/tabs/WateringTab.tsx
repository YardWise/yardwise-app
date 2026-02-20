import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

function capitalize(val: string) {
  if (!val) return val;
  return val.charAt(0).toUpperCase() + val.slice(1).replace(/_/g, " ");
}

export default function WateringTab({ data }) {
  const water = data?.domain_behaviors?.water_behavior ?? {};

  if (!water.primary_pattern && !water.retention_class) return null;

  return (
    <View style={{ gap: spacing.md }}>
      <Text muted>
        How your soil handles water directly affects irrigation needs, disease
        risk, and root health.
      </Text>

      <ReportSection title="Water Behavior Profile">
        <View style={{ gap: spacing.xs }}>
          {water.retention_class && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Retention: </Text>
              <Text muted>{capitalize(water.retention_class)}</Text>
            </Text>
          )}
          {water.drainage_rate && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Drainage rate: </Text>
              <Text muted>{capitalize(water.drainage_rate)}</Text>
            </Text>
          )}
          {water.drought_risk && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Drought risk: </Text>
              <Text muted>{capitalize(water.drought_risk)}</Text>
            </Text>
          )}
          {water.runoff_risk && (
            <Text>
              <Text style={{ fontWeight: "600" }}>Runoff risk: </Text>
              <Text muted>{capitalize(water.runoff_risk)}</Text>
            </Text>
          )}
        </View>
      </ReportSection>

      {water.primary_pattern && (
        <ReportSection title="Primary Pattern">
          <Text muted>{water.primary_pattern}</Text>
        </ReportSection>
      )}

      {water.seasonal_note && (
        <ReportSection title="Current Season Note">
          <Text muted>{water.seasonal_note}</Text>
        </ReportSection>
      )}
    </View>
  );
}
