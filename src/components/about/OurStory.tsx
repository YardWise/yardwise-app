import { Link } from "expo-router";
import React from "react";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";

import { theme } from "../../theme";
import { spacing } from "../../theme/spacing";
import { Text } from "../UI/Text";

const STORY_IMAGE = require("../../../assets/images/about/yardwise-ourStory.png");

export default function OurStory() {
  const { width } = useWindowDimensions();

  // Same breakpoint logic you’re now using elsewhere
  const isMobile = width < 900;

  return (
    <View style={styles.container}>
      <View style={styles.titleWrapper}>
        <Text variant="h2" style={styles.title}>
          Our Story
        </Text>
      </View>

      <View style={[styles.row, isMobile && styles.rowMobile]}>
        {/* LEFT COLUMN — IMAGE (desktop only) */}
        {!isMobile && (
          <View style={styles.leftColumn}>
            <Image
              source={STORY_IMAGE}
              style={styles.ourStoryImage}
              resizeMode="contain"
            />
          </View>
        )}

        {/* RIGHT COLUMN — COPY */}
        <View style={styles.rightColumn}>
          <Text style={styles.textModifications}>
            YardWise began with a common problem: having a lawn for the first
            time and not knowing what to do with it.
          </Text>

          <Text style={styles.textModifications}>
            When I became a homeowner, I quickly realized how little clear,
            trustworthy guidance existed for lawn care. Most advice online was
            generic. Recommendations assumed the same conditions everywhere.
            There was no reliable place to learn how to care for a lawn based on
            where you actually live, your soil, your climate, and your real
            constraints.
          </Text>

          <Text style={styles.textModifications}>
            At the same time, I was surrounded by family members who worked in
            landscaping. I heard about the challenges they faced every day.
            Inconsistent results. Conflicting guidance. Homeowners making
            decisions without understanding the conditions beneath their lawns.
            The work was real, hands on, and often undervalued.
          </Text>

          <Text style={styles.textModifications}>
            YardWise was created to bridge that gap.
          </Text>

          <Text style={styles.textModifications}>
            Not by replacing professionals. Not by pushing products. But by
            translating trusted public information into clear, practical
            understanding. So homeowners can make better decisions, and the
            people who care for lawns can work from a foundation of real
            information.
          </Text>

          <Text style={styles.textModifications}>
            That is where YardWise started. And it is what we continue to focus
            on today.
          </Text>

          <Text style={styles.textModifications}>
            Today, YardWise analyzes{" "}
            <Link href="/how-it-works#data" asChild>
              <Text style={styles.linkText}>
                official USDA soil survey and environmental datasets
              </Text>
            </Link>{" "}
            across all 50 states, including Alaska and Puerto Rico, to deliver
            location-specific lawn guidance.
          </Text>
        </View>
      </View>

      {/* MINIMAL SEPARATOR */}
      <View style={[styles.separatorWrapper, isMobile && styles.separatorWrapperMobile]}>
        <View style={styles.separator} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: spacing.lg,
  },

  titleWrapper: {
    width: "100%",
    alignItems: "center",
    marginBottom: theme.spacing.xxl,
  },

  title: {
    textAlign: "center",
  },

  /* Desktop row */
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.lg,
  },

  /* Mobile stack */
  rowMobile: {
    flexDirection: "column",
  },

  leftColumn: {
    flex: 1,
    maxWidth: 560,
    height: 750,
    paddingVertical: theme.spacing.xl,
    overflow: "hidden",
  },

  ourStoryImage: {
    width: "100%",
    height: "100%",
  },

  rightColumn: {
    flex: 1,
    width: "100%", // ensures full width on mobile
  },

  linkText: {
    color: theme.colors.deepForest,
    textDecorationLine: "underline",
    fontWeight: "600",
  },

  textModifications: {
    marginBottom: theme.spacing.xl,
    // color: colors.text,
  },

  separatorWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 80,
  },

  separatorWrapperMobile: {
    marginTop: 48,
  },

  separator: {
    width: 80,
    height: 3,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
});
