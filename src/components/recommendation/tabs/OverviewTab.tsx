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
        This YardWise report analyzes your lawn using location-based soil data,
        regional climate patterns, and known soil behavior for your area.
      </Text>

      {/* SUMMARY */}
      <ReportSection title="Summary">
        <View style={{ flexDirection: "row" }}>
          <Text>Report Address: </Text>
          <Text muted>{geocode?.formatted}</Text>
        </View>
        {/* <View style={{ flexDirection: "row", alignItems: "center", marginTop: spacing.xs }}>
          <View
            style={{
              width: 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: theme.colors.moss,
              marginRight: 6,
            }}
          />
          <Text muted style={{ fontSize: 13 }}>
            Pro Report
          </Text>
        </View> */}
      </ReportSection>

      {/* CONFIDENCE */}
      <ReportSection title="Recommendation Confidence">
        {isPro ? (
          <>
            <Text muted style={{ marginBottom: spacing.sm }}>
              Recommendation Confidence:{" "}
              <Text style={{ fontWeight: "600" }}>High</Text>
            </Text>

            <Text muted>
              This Pro report uses YardWise’s full soil resolution pipeline to
              deliver narrowed recommendations based on verified soil behavior
              and site-specific constraints.
            </Text>

            <Text muted style={{ marginTop: spacing.sm }}>
              Guidance in this report is designed to reduce guesswork and help
              you make confident lawn care decisions.
            </Text>
          </>
        ) : hasNearbySoilProfile ? (
          <>
            <Text muted style={{ marginBottom: spacing.sm }}>
              Recommendation Confidence: Estimated (Nearby Conditions)
            </Text>

            <Text muted>
              This report is generated using regional soil patterns, nearby soil
              profiles, and historical climate behavior to estimate what is most
              likely true for lawns in your area.
            </Text>

            <Text muted style={{ marginTop: spacing.sm }}>
              These recommendations reflect typical conditions near your
              address, not yet verified conditions for your exact property.
              {"\n\n"}
            </Text>

            <Text style={{ marginTop: spacing.sm, fontWeight: "500" }}>
              Think of this report as a neighborhood-level preview of what
              YardWise would recommend once your exact soil conditions are
              verified.{"\n\n"}YardWise has access to higher-quality soil data
              that can improve recommendation precision. Unlock Pro to apply
              this data toward a higher-confidence, location-refined
              recommendation.
            </Text>
          </>
        ) : (
          <>
            <Text muted style={{ marginBottom: spacing.sm }}>
              Recommendation Confidence: Estimated (Nearby Conditions)
            </Text>

            <Text muted>
              This report is generated using regional soil patterns, nearby soil
              profiles, and historical climate behavior to estimate what is most
              likely true for lawns in your area.
            </Text>

            <Text muted style={{ marginTop: spacing.sm }}>
              These recommendations reflect typical conditions near your
              address, not yet verified conditions for your exact property.
              {"\n\n"}
            </Text>

            <Text style={{ marginTop: spacing.sm, fontWeight: "500" }}>
              Think of this report as a neighborhood-level preview of what
              YardWise would recommend once your exact soil conditions are
              verified.{"\n\n"}YardWise has access to higher-quality soil data
              that can improve recommendation precision. Unlock Pro to apply
              this data toward a higher-confidence, location-refined
              recommendation.
            </Text>
          </>
        )}
      </ReportSection>
    </View>
  );
}
