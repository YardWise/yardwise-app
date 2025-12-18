import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

export default function SeasonalTab({ data }) {
  const climate = data?.recommendations?.maintenance?.climate ?? "unknown";

  const climateLabel =
    climate === "warm"
      ? "a warm-season climate"
      : climate === "cool"
      ? "a cool-season climate"
      : "your local climate";

  return (
    <View style={{ gap: spacing.xl }}>

      {/* INTRO */}
      <Text muted>
        Lawn care needs change throughout the year as growth patterns,
        temperatures, and moisture conditions shift. Seasonal guidance adapts
        recommendations over time based on your soil profile, grass type, and{" "}
        {climateLabel}.
      </Text>

      {/* PREVIEW */}
      <ReportSection title="Seasonal Coverage (Preview)">
        <Text muted>
          - Early season: dormancy transitions and preparation
        </Text>
        <Text muted>
          - Active growth: mowing, watering, and stress prevention
        </Text>
        <Text muted>
          - Peak heat: irrigation efficiency and damage avoidance
        </Text>
        <Text muted>
          - Late season: recovery, weed prevention, and preparation
        </Text>
      </ReportSection>

      {/* WHY ACCOUNT */}
      <ReportSection title="Why Seasonal Guidance Requires an Account">
        <Text muted>
          Seasonal recommendations are time-sensitive and update throughout the
          year as conditions change. Creating a YardWise account allows these
          recommendations to stay current, personalized, and accessible over
          time.
        </Text>
      </ReportSection>

      {/* ACCOUNT CTA (NOT PRO) */}
      <Text
        style={{
          marginTop: spacing.sm,
          fontWeight: "600",
        }}
      >
        Create a YardWise account to unlock seasonal guidance
      </Text>

      {/* MICRO CONTEXT */}
      <Text muted>
        Seasonal timing is automatically adjusted for your location and climate.
      </Text>

    </View>
  );
}
