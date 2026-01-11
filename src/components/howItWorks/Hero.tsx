import React from "react";
import {
  Image,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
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
    <View style={styles.wrapper}>
      {/* TITLE */}
      <View style={styles.headerRow}>
        <Text variant="h1" style={styles.heading}>
          How YardWise Works
        </Text>
      </View>

      {/* STEPS */}
      <View
        style={[
          styles.stepsRow,
          isMobile && styles.stepsRowMobile,
        ]}
      >
        <Step
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-1.transparent.png")}
          title="Locate Your Soil"
          desc="We match your address to nationally maintained soil and environmental datasets."
          isMobile={isMobile}
          showArrow
        />

        <Step
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-2-transparent.png")}
          title="Analyze Soil Conditions"
          desc="YardWise evaluates texture, drainage, horizons, organic matter, and climate context."
          isMobile={isMobile}
          showArrow
        />

        <Step
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-3-transparent.png")}
          title="Build Your Soil Profile"
          desc="Raw data is translated into a clear soil profile that explains what your lawn can support."
          isMobile={isMobile}
          showArrow
        />

        <Step
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-4-transparent.png")}
          title="Tailored Lawn Guidance"
          desc="Recommendations are generated only when they fit your soil — never generic advice."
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
  imageSource: number;
  title: string;
  desc: string;
  isMobile: boolean;
  showArrow?: boolean;
};

function Step({
  imageSource,
  title,
  desc,
  isMobile,
  showArrow,
}: StepProps) {
  return (
    <View 
      style={[styles.stepWrapper,
        isMobile && { paddingTop: 16 }
      ]}>
      <View
        style={[
          styles.step,
          isMobile && styles.stepMobile,
        ]}
      >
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
      {!isMobile && showArrow && <FlowArrow />}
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

  headerRow: {
    alignItems: "center",
    marginBottom: 64,
  },

  heading: {
    textAlign: "center",
    color: theme.colors.textPrimary,
  },

  /* Desktop row */
  stepsRow: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  /* Mobile stack */
  stepsRowMobile: {
    flexDirection: "column",
    alignItems: "center",
    gap: 48,
  },

  /* Step wrapper anchors arrow */
  stepWrapper: {
    position: "relative",
  },

  step: {
    width: 200,
    alignItems: "center",
  },

  stepMobile: {
    width: "100%",
    maxWidth: 360,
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
});
