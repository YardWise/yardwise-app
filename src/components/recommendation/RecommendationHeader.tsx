import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function RecommendationHeader({ geocode, scores }) {
  const soilScore = scores?.soil;

  return (
    <View style={styles.section}>
      
      {/* CONTAINER (maxWidth like homepage) */}
      <View style={styles.container}>

        {/* TWO COLUMN LAYOUT */}
        <View style={styles.row}>

          {/* LEFT COLUMN */}
          <View style={styles.leftColumn}>
            <Text variant="h2" style={styles.title}>
              Your Detailed Report
            </Text>

            <Text style={styles.description}>
              An organized view of your soil insights and personalized lawn guidance.
              This report distills complex soil data into clear, practical explanations
              tailored to your property.
            </Text>

            <Text style={styles.description}>
              Each section is designed to help you understand the conditions beneath
              your yard and how they influence growth.
            </Text>

            <Text style={styles.description}>
              Use these insights to make informed decisions and build a healthier,
              more resilient lawn over time.
            </Text>

            <Text style={styles.description}>
              The Products tab highlights soil amendments, grass seed,
              and care items specifically matched to your soil profile, so you can
              confidently choose what your yard truly needs.
            </Text>
          </View>

          {/* RIGHT COLUMN */}
          <View style={styles.rightColumn}>
            <View style={styles.visualPlaceholder} />
          </View>

        </View>

        {/* MINIMAL SEPARATOR */}
        <View style={styles.separatorWrapper}>
          <View style={styles.separator} />
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingTop: 120,
    paddingBottom: 60,
    backgroundColor: theme.colors.bg, // use your bg token
    width: "100%",
  },

  container: {
    width: "100%",
    maxWidth: 1100, // same width as homepage container
    alignSelf: "center",
    paddingHorizontal: theme.spacing.xl,
    borderTopColor: theme.colors.neutralGrey,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leftColumn: {
    flex: 1,
    maxWidth: 560, // a bit wider so copy breathes
    paddingBottom: theme.spacing.xl,
  },

  rightColumn: {
    flex: 1,
    alignItems: "flex-end",
  },

  title: {
    marginBottom: theme.spacing.xxl,
  },

  description: {
    fontSize: 16,
    color: "#4a5a53",
    maxWidth: 560,
    lineHeight: 24,
    marginBottom: theme.spacing.sm, // give each statement its own space
  },

  visualPlaceholder: {
    width: 260,
    height: 180,
    backgroundColor: "#b7d1ad",
    borderRadius: 16,
  },

  separatorWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 80,
  },

  separator: {
    width: 80,
    height: 2,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
});
