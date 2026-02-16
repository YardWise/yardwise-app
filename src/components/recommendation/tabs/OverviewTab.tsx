import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

export default function OverviewTab({ data, isPro, hasNearbySoilProfile }) {
  const { geocode, scores } = data;

  const soilConfidence = scores?.confidence ?? {};
  const confidenceLevel = soilConfidence.level ?? "estimate";

  return (
    <View style={{ gap: spacing.md }}>
      {/* INTRO / PURPOSE */}
      <Text muted>
        This report analyzes soil structure, climate patterns, and known
        regional behavior to explain what’s influencing lawn growth in your
        area.
      </Text>

      {/* SUMMARY */}
      <ReportSection title="Summary">
        <View style={{ flexDirection: "row" }}>
          <Text>Report Address: </Text>
          <Text muted>{geocode?.formatted}</Text>
        </View>
      </ReportSection>

      {/* CONFIDENCE */}
      <ReportSection title="How This Report Is Built">
        {isPro ? (
          <>
            <Text muted style={{ marginBottom: spacing.sm }}>
              Recommendation Confidence:{" "}
              <Text style={{ fontWeight: "600" }}>High</Text>
            </Text>

            <Text muted>
              This Pro report uses YardWise’s full soil resolution pipeline to
              deliver location-refined recommendations based on verified soil
              behavior and site-specific constraints.
            </Text>

            <Text muted style={{ marginTop: spacing.sm }}>
              Guidance in this report is designed to reduce guesswork and help
              you make clear, confident lawn care decisions.
            </Text>
          </>
        ) : hasNearbySoilProfile ? (
          <>
            <Text muted style={{ marginBottom: spacing.sm }}>
              Built from regional soil profiles and historical climate behavior.
            </Text>

            <Text muted>
              This analysis combines dominant soil patterns in your location
              with regional climate data to identify the conditions most likely
              affecting your lawn.
            </Text>

            <Text muted style={{ marginTop: spacing.sm }}>
              While soil can vary slightly from property to property, the
              patterns identified here reflect the structural behavior common in
              your area.
            </Text>

            <Text style={{ marginTop: spacing.sm, fontWeight: "500" }}>
              Unlock your personalized Action Plan to see:
              {"\n\n"}• Step-by-step seasonal guidance
              {"\n"}• Exact amendment quantities
              {"\n"}• Grass-specific adjustments
              {"\n"}• Priority order of improvements
              {"\n"}• Product-level recommendations
              {"\n\n"}Turn insight into execution.
            </Text>
          </>
        ) : (
          <>
            <Text muted style={{ marginBottom: spacing.sm }}>
              Built from regional soil profiles and historical climate behavior.
            </Text>

            <Text muted>
              This analysis combines dominant soil patterns in your location
              with regional climate data to identify the conditions most likely
              affecting your lawn.
            </Text>

            <Text muted style={{ marginTop: spacing.sm }}>
              While soil can vary slightly from property to property, the
              patterns identified here reflect the structural behavior common in
              your area.
            </Text>

            <Text style={{ marginTop: spacing.sm, fontWeight: "500" }}>
              Unlock your personalized Action Plan to see:
              {"\n\n"}• Step-by-step seasonal guidance
              {"\n"}• Exact amendment quantities
              {"\n"}• Grass-specific adjustments
              {"\n"}• Priority order of improvements
              {"\n"}• Product-level recommendations
              {"\n\n"}Turn insight into execution.
            </Text>
          </>
        )}
      </ReportSection>
    </View>
  );
}
