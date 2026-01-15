import React from "react";
import {
  Image,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function SoilInsightsSection() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View
      style={[
        styles.sectionWrapper,
        isMobile && styles.sectionWrapperMobile,
      ]}
    >
      <View
        style={[
          styles.row,
          isMobile && styles.rowMobile,
        ]}
      >
        {/* Report Preview Mockup */}
        <View
          style={[
            styles.mockupContainer,
            isMobile && styles.mockupContainerMobile,
          ]}
        >
          <Image
            source={require("../../../assets/images/landing/yardwise-reports-trans.png")}
            style={[
              styles.mockupImage,
              isMobile && styles.mockupImageMobile,
            ]}
            resizeMode="contain"
          />
        </View>

        {/* Text */}
        <View style={styles.textContainer}>
          {/* <Text variant="caption" style={styles.eyebrow}>
            02 — PRODUCT
          </Text> */}

          <Text variant="h2" style={styles.title}>
            Smarter Lawn Decisions Start With Your Soil.
          </Text>

          <Text muted style={styles.paragraph}>
            YardWise helps homeowners understand their soil and make better lawn decisions.
            We translate soil conditions into straightforward insights and step-by-step care guidance.
          </Text>

          <Text muted style={styles.paragraph}>
            Instead of guessing which grass, fertilizer, or watering schedule
            might work, YardWise starts with the soil beneath your home and builds
            a plan around it.
          </Text>

          <Text style={styles.highlight}>
            Your soil is unique. Your lawn care plan should be too.
          </Text>
        </View>
      </View>
    </View>
  );
}

/* ───────────────────────────────────────────────
   Styles
─────────────────────────────────────────────── */

const styles = StyleSheet.create({
  /* Section */
  sectionWrapper: {
    width: "100%",
    paddingVertical: 120,
    paddingHorizontal: theme.spacing.xl,
    backgroundColor: theme.colors.bg,
  },

  sectionWrapperMobile: {
    paddingVertical: 80,
    paddingHorizontal: theme.spacing.lg,
  },

  /* Desktop / tablet row */
  row: {
    maxWidth: 1200,
    width: "100%",
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 48,
  },

  /* Mobile stack */
  rowMobile: {
    flexDirection: "column",
    gap: 40,
  },

  /* Mockup */
  mockupContainer: {
    flex: 1,
    alignItems: "center",
  },

  mockupContainerMobile: {
    width: "100%",
    paddingTop: 24,
    paddingBottom: 40,
  },

  mockupImage: {
    width: "100%",
    maxWidth: 520,
    height: 500,
  },

  mockupImageMobile: {
    maxHeight: 420,
  },

  /* Text */
  textContainer: {
    flex: 1,
  },

  eyebrow: {
    letterSpacing: 1,
    marginBottom: theme.spacing.sm,
    color: theme.colors.neutralGrey,
  },

  title: {
    marginBottom: theme.spacing.md,
    color: theme.colors.textPrimary,
  },

  paragraph: {
    marginBottom: theme.spacing.md,
    lineHeight: 22,
  },

  highlight: {
    marginTop: theme.spacing.md,
    fontFamily: "Avenir-Demi",
    color: theme.colors.deepForest,
  },
});
