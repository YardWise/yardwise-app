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
          <Text>Report Address: </Text><Text muted>{geocode?.formatted}</Text>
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
              This Pro report uses YardWise’s full soil resolution pipeline to deliver
              narrowed recommendations based on verified soil behavior and
              site-specific constraints.
            </Text>

            <Text muted style={{ marginTop: spacing.sm }}>
              Guidance in this report is designed to reduce guesswork and help
              you make confident lawn care decisions.
            </Text>
          </>
        ) : hasNearbySoilProfile ? (
          <>
            <Text muted style={{ marginBottom: spacing.sm }}>
              Recommendation Confidence: Estimated
            </Text>

            <Text muted>
              This report uses regional soil patterns and historical data to generate
              conservative recommendations for your location.
            </Text>

            <Text muted style={{ marginTop: spacing.sm }}>
              Where available, YardWise also draws from higher-resolution soil data
              near your area to improve the precision of these estimates.
            </Text>

            <Text style={{ marginTop: spacing.sm }}>
              In this area, YardWise has access to higher-quality soil data that can
              improve recommendation precision. Upgrade to Pro to apply this data
              toward a higher-confidence, location-refined recommendation.
            </Text>
          </>
        ) : (
          <>
            <Text muted style={{ marginBottom: spacing.sm }}>
              Recommendation Confidence: Estimated
            </Text>

            <Text muted>
              This report uses regional soil patterns and historical data to generate
              conservative recommendations for your location.
            </Text>

            <Text muted style={{ marginTop: spacing.sm }}>
              Because individual soil samples and on-site measurements are not
              yet available, guidance is intentionally broad to reduce the risk
              of incorrect treatment.
            </Text>

            <Text style={{ marginTop: spacing.sm }}>
              Upgrade to Pro to receive a more refined recommendation with
              improved confidence based on advanced soil modeling and
              location-specific constraints.
            </Text>
          </>
        )}


      </ReportSection>

    </View>
  );
}
