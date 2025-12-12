import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function SoilReassuranceSection() {
  return (
    <View style={styles.shadowTopWrapper}>
      <View style={styles.shadowBottomWrapper}>
        <View style={styles.wrapper}>

          {/* Poetic Statement */}
          <Text variant="h2" style={styles.heading}>
            Every yard has a story beneath the surface.
          </Text>

          <Text muted style={styles.subheading}>
            YardWise helps you understand yours with clarity, science, 
            and insights tailored to your land.
          </Text>

          {/* Benefit Row */}
          <View style={styles.row}>

            <Benefit
              icon="analytics-outline"
              title="Detailed Soil Profile"
              desc="Understand composition, structure, and key soil traits unique to your yard."
            />

            <Benefit
              icon="leaf-outline"
              title="Personalized Lawn Plan"
              desc="Get recommendations aligned to your soil’s needs, climate, and growth potential."
            />

            <Benefit
              icon="water-outline"
              title="Smart Water Guidance"
              desc="Learn how your soil retains moisture and how to water effectively year-round."
            />

          </View>

        </View>
      </View>
    </View>
  );
}

function Benefit({ icon, title, desc }) {
  return (
    <View style={styles.benefit}>
      <Ionicons
        name={icon}
        size={38}
        color={theme.colors.deepForest}
        style={{ marginBottom: 10 }}
      />
      <Text variant="h3" style={styles.bTitle}>{title}</Text>
      <Text muted style={styles.bDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Soft upward shadow (matches ValueProps)
  shadowTopWrapper: {
    width: "100%",
    backgroundColor: "transparent",
    shadowColor: theme.colors.deepForest,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    zIndex: 2,
  },

  // Soft downward shadow bleeding into footer
  shadowBottomWrapper: {
    width: "100%",
    backgroundColor: "transparent",
    shadowColor: theme.colors.deepForest,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
    zIndex: 1,
  },

  wrapper: {
    width: "100%",
    paddingVertical: 70,
    paddingHorizontal: 20,
    backgroundColor: theme.colors.soilDark + "10",
    alignItems: "center",
  },

  heading: {
    textAlign: "center",
    marginBottom: 10,
    color: theme.colors.deepForest,
    maxWidth: 500,
  },

  subheading: {
    textAlign: "center",
    maxWidth: 420,
    marginBottom: 40,
    lineHeight: 22,
  },

  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 40,
    flexWrap: "wrap",
  },

  benefit: {
    width: 240,
    alignItems: "center",
    marginBottom: 30,
  },

  bTitle: {
    textAlign: "center",
    marginBottom: 6,
  },

  bDesc: {
    textAlign: "center",
    lineHeight: 20,
  },
});
