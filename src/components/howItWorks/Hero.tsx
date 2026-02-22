import React from "react";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";
import { theme } from "../../theme";
import { colors } from "../../theme/colors";
import { Text } from "../UI/Text";
import FlowArrow from "./FlowArrow";

/* ───────────────────────────────────────────────
   Component
─────────────────────────────────────────────── */

export default function HowItWorksHero() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={[styles.wrapper, isMobile && styles.wrapperMobile]}>
      {/* TITLE */}
      <View style={[styles.headerRow, isMobile && styles.headerRowMobile]}>
        <Text variant="h1" style={styles.heading}>
          How YardWise Works
        </Text>
      </View>

      {/* STEPS */}
      <View style={[styles.stepsRow, isMobile && styles.stepsRowMobile]}>
        <Step
          step={1}
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-1.transparent.png")}
          title="We Locate Your Soil"
          desc="Enter your address and we match it to nationally maintained soil and environmental datasets."
          isMobile={isMobile}
          showArrow
        />

        <Step
          step={2}
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-2-transparent.png")}
          title="We Analyze the Conditions"
          desc="Texture, drainage, organic matter, and climate are evaluated to understand how your soil behaves."
          isMobile={isMobile}
          showArrow
        />

        <Step
          step={3}
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-3-transparent.png")}
          title="We Factor In Your Goals"
          desc="Tell us your lawn type, priorities, and timeline so recommendations match your intent — not generic advice."
          isMobile={isMobile}
          showArrow
        />

        <Step
          step={4}
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-4-transparent.png")}
          title="You Get Soil-Specific Guidance"
          desc="A clear, personalized lawn plan built around your exact soil and goals."
          isMobile={isMobile}
        />
      </View>
    </View>
  );
}

/* ───────────────────────────────────────────────
   Step
─────────────────────────────────────────────── */

type StepProps = {
  step: number;
  imageSource: number;
  title: string;
  desc: string;
  isMobile: boolean;
  showArrow?: boolean;
};

function Step({ step, imageSource, title, desc, isMobile, showArrow }: StepProps) {
  if (isMobile) {
    return (
      <View style={styles.mobileStep}>
        {/* Number badge + connecting line */}
        <View style={styles.mobileStepLeft}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepBadgeText}>{step}</Text>
          </View>
          {showArrow && <View style={styles.stepConnector} />}
        </View>

        {/* Content */}
        <View style={styles.mobileStepContent}>
          <Text variant="h3" style={styles.mobileStepTitle}>{title}</Text>
          <Text style={styles.mobileStepDesc}>{desc}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.stepWrapper}>
      <View style={styles.step}>
        <View style={styles.imageWrapper}>
          <Image
            source={imageSource}
            style={styles.stepImage}
            resizeMode="contain"
          />
        </View>

        <Text variant="h3" style={styles.stepTitle}>
          {title}
        </Text>

        <Text style={styles.stepDesc}>{desc}</Text>
      </View>

      {/* Decorative arrow (desktop only) */}
      {showArrow && <FlowArrow />}
    </View>
  );
}

/* ───────────────────────────────────────────────
   Styles
─────────────────────────────────────────────── */

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    paddingTop: 130,
    paddingBottom: 80,
    paddingHorizontal: 24,
    backgroundColor: colors.sageGreen,
    zIndex: 2,
  },

  wrapperMobile: {
    paddingTop: 88,
    paddingBottom: 48,
  },

  headerRow: {
    alignItems: "center",
    marginBottom: 64,
  },

  headerRowMobile: {
    marginBottom: 36,
  },

  heading: {
    textAlign: "center",
    color: theme.colors.textPrimary,
  },

  /* ── Desktop row ── */
  stepsRow: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  stepsRowMobile: {
    flexDirection: "column",
    alignItems: "stretch",
    maxWidth: 480,
    alignSelf: "center",
    width: "100%",
  },

  /* Desktop step wrapper anchors arrow */
  stepWrapper: {
    position: "relative",
  },

  step: {
    width: 200,
    alignItems: "center",
  },

  imageWrapper: {
    width: "100%",
    height: 200,
    marginBottom: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  stepImage: {
    width: 150,
    height: 150,
  },

  stepTitle: {
    minHeight: 48,
    marginBottom: 8,
    color: theme.colors.textPrimary,
    textAlign: "center",
  },

  stepDesc: {
    fontSize: 16,
    lineHeight: 22,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },

  /* ── Mobile step row layout ── */
  mobileStep: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 4,
  },

  mobileStepLeft: {
    alignItems: "center",
    marginRight: 16,
    width: 36,
  },

  stepBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.deepForest,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  stepBadgeText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },

  stepConnector: {
    width: 2,
    flex: 1,
    minHeight: 32,
    backgroundColor: theme.colors.deepForest,
    opacity: 0.2,
    marginTop: 6,
    marginBottom: 6,
  },

  mobileStepContent: {
    flex: 1,
    paddingBottom: 32,
  },

  mobileStepTitle: {
    color: theme.colors.textPrimary,
    marginBottom: 6,
    marginTop: 4,
  },

  mobileStepDesc: {
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.textSecondary,
  },
});
