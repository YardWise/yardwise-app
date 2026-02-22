import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function SoilReassuranceSection() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={styles.shadowTopWrapper}>
      <View style={styles.shadowBottomWrapper}>
        <View style={[styles.wrapper, isMobile && styles.wrapperMobile]}>

          <Text variant="h2" style={[styles.heading, isMobile && styles.headingMobile]}>
            Every yard has a story beneath the surface.
          </Text>

          <Text muted style={styles.subheading}>
            YardWise helps you understand yours with clarity, science,
            and insights tailored to your land.
          </Text>

          <View style={[styles.row, isMobile && styles.rowMobile]}>
            <Benefit
              icon="analytics-outline"
              title="Detailed Soil Profile"
              desc="Understand composition, structure, and key soil traits unique to your yard."
              isMobile={isMobile}
            />

            <Benefit
              icon="leaf-outline"
              title="Personalized Lawn Plan"
              desc="Get recommendations aligned to your soil's needs, climate, and growth potential."
              isMobile={isMobile}
            />

            <Benefit
              icon="water-outline"
              title="Smart Water Guidance"
              desc="Learn how your soil retains moisture and how to water effectively year-round."
              isMobile={isMobile}
            />
          </View>

        </View>
      </View>
    </View>
  );
}

function Benefit({ icon, title, desc, isMobile }) {
  if (isMobile) {
    return (
      <View style={styles.benefitMobile}>
        <Ionicons
          name={icon}
          size={28}
          color={theme.colors.deepForest}
          style={styles.benefitMobileIcon}
        />
        <View style={styles.benefitMobileText}>
          <Text variant="h3" style={styles.bTitleMobile}>{title}</Text>
          <Text muted style={styles.bDescMobile}>{desc}</Text>
        </View>
      </View>
    );
  }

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
  shadowTopWrapper: {
    width: "100%",
    backgroundColor: "transparent",
    shadowColor: theme.colors.deepForest,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    zIndex: 2,
  },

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

  wrapperMobile: {
    paddingVertical: 48,
    paddingHorizontal: 24,
  },

  heading: {
    textAlign: "center",
    marginBottom: 10,
    color: theme.colors.deepForest,
    maxWidth: 500,
  },

  headingMobile: {
    fontSize: 24,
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

  rowMobile: {
    flexDirection: "column",
    gap: 24,
    width: "100%",
    alignItems: "stretch",
  },

  benefit: {
    width: 240,
    alignItems: "center",
    marginBottom: 30,
  },

  benefitMobile: {
    width: "100%",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
  },

  benefitMobileIcon: {
    marginTop: 2,
    flexShrink: 0,
  },

  benefitMobileText: {
    flex: 1,
  },

  bTitle: {
    textAlign: "center",
    marginBottom: 6,
  },

  bTitleMobile: {
    marginBottom: 4,
  },

  bDesc: {
    textAlign: "center",
    lineHeight: 20,
  },

  bDescMobile: {
    lineHeight: 20,
  },
});
