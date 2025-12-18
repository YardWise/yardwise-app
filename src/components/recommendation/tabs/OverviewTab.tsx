import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";


export default function OverviewTab({ data }) {
  const { geocode, scores } = data;

  const soilConfidence = scores?.confidence ?? {};

  return (
    <View style={{ gap: spacing.md }}>
      <Text muted>
        Recommendation confidence reflects how complete and precise the available soil
        data is for your location. This section explains the factors used to determine
        how strongly these recommendations can be relied upon.
      </Text>
      
      <ReportSection title="Summary">
        <Text muted>{geocode?.formatted}</Text>
      </ReportSection>

      <ReportSection title="Recommendation Confidence">
        <Text 
          muted 
          style={{ 
            marginBottom: spacing.sm 
          }}
          >Confidence Level: {soilConfidence.level ?? "N/A"}</Text>

        <Text muted>Confidence factors:</Text>
          {Array.isArray(soilConfidence.reasons) && soilConfidence.reasons.length > 0 && (
            <View style={{ marginTop: spacing.sm }}>
              {soilConfidence.reasons.map((reason, idx) => (
                <View
                  key={idx}
                  style={{
                    flexDirection: "row",
                    alignItems: "flex-start",
                    marginBottom: spacing.xs,
                    paddingLeft: spacing.lg,
                  }}
                >
                  <Text muted style={{ marginRight: 6 }}>-</Text>
                  <Text muted style={{ flex: 1 }}>
                    {reason}
                  </Text>
                </View>
              ))}
            </View>
          )}
      </ReportSection>

    

      {/* <ReportSection title="Grass Fit">
        <Text muted>
          Recommended: {grass.recommended?.length ? grass.recommended.join(", ") : "None"}
        </Text>
        <Text muted>
          Avoid: {grass.avoid?.length ? grass.avoid.join(", ") : "None"}
        </Text>
      </ReportSection>

      <ReportSection title="Amendments">
        <Text muted>
          Recommended: {amendments.recommended?.length ? amendments.recommended.join(", ") : "None"}
        </Text>
      </ReportSection> */}

    </View>
  );
}
