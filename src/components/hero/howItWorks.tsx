import { View } from "react-native";
import { Text } from "../../components/UI/Text";
import { theme } from "../../theme";

export function HowItWorks() {
  return (
    <View
      style={{
        width: "100%",
        maxWidth: 1100,
        alignSelf: "center",
        paddingVertical: 80,
        paddingHorizontal: theme.spacing.xl,
      }}
    >
      {/* Section Label */}
      <Text
        variant="caption"
        muted
        style={{ marginBottom: 12, letterSpacing: 1.2 }}
      >
        01 — HOW IT WORKS
      </Text>

      {/* Section Title */}
      <Text
        variant="h2"
        style={{ marginBottom: 40, maxWidth: 500 }}
      >
        A simple three-step process to understand your soil.
      </Text>

      {/* 3-Step Grid */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 32,
          flexWrap: "wrap",
        }}
      >
        {/* STEP 1 */}
        <View style={{ width: "30%", minWidth: 250 }}>
          <Text variant="h3" style={{ marginBottom: 8 }}>
            01 — Enter Your Address
          </Text>
          <Text muted>
            We locate your exact soil profile from national soil databases—
            no guessing, no samples needed.
          </Text>
        </View>

        {/* STEP 2 */}
        <View style={{ width: "30%", minWidth: 250 }}>
          <Text variant="h3" style={{ marginBottom: 8 }}>
            02 — Analyze Your Soil
          </Text>
          <Text muted>
            YardWise evaluates your soil texture, drainage, horizons,
            and environmental factors automatically.
          </Text>
        </View>

        {/* STEP 3 */}
        <View style={{ width: "30%", minWidth: 250 }}>
          <Text variant="h3" style={{ marginBottom: 8 }}>
            03 — Get a Personalized Plan
          </Text>
          <Text muted>
            You receive tailored grass, amendment, and watering guidelines
            based on your soil’s unique characteristics.
          </Text>
        </View>
      </View>
    </View>
  );
}
