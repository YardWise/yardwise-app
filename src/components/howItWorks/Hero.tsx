import React from "react";
import { Image, View } from "react-native";
import { theme } from "../../theme";
import { colors } from "../../theme/colors";
import { Text } from "../UI/Text";
import FlowArrow from "./FlowArrow";

export default function HowItWorksHero() {
  return (
    <View style={ styles.wrapper }>
      {/* TOP ROW — TITLE */}
      <View style={styles.headerRow}>
        <Text variant="h1" style={styles.heading}>
          How YardWise Works
        </Text>
      </View>

      {/* BOTTOM ROW — STEPS */}
      <View style={styles.stepsRow}>
        <Step
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-1.transparent.png")}
          title="Locate Your Soil"
          desc="We match your address to nationally maintained soil and environmental datasets."
        />

        <FlowArrow />

        <Step
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-2-transparent.png")}
          title="Analyze Soil Conditions"
          desc="YardWise evaluates texture, drainage, horizons, organic matter, and climate context."
        />

        <FlowArrow />

        <Step
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-3-transparent.png")  }
          title="Build Your Soil Profile"
          desc="Raw data is translated into a clear soil profile that explains what your lawn can support."
        />

        <FlowArrow />

        <Step
          imageSource={require("../../../assets/images/how-it-works/yardwise-owl-hiw-4-transparent.png")}
          title="Tailored Lawn Guidance"
          desc="Recommendations are generated only when they fit your soil — never generic advice."
        />
      </View>
    </View>
  );
}

function Step({
  imageSource,
  title,
  desc,
}: {
  imageSource: any;
  title: string;
  desc: string;
}) {
  return (
    <View style={styles.step}>
      {/* IMAGE PLACEHOLDER */}
      <View style={styles.imageWrapper}>
        {imageSource && (
          <Image
            source={imageSource}
            style={styles.stepImage}
            resizeMode="contain"
          />
        )}
      </View>

      <Text variant="h3" style={styles.stepTitle}>
        {title}
      </Text>

      <Text style={styles.stepDesc}>{desc}</Text>
    </View>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    paddingTop: 130, // breathing room from navbar
    paddingBottom: 80,
    paddingHorizontal: 24,
    backgroundColor: colors.sageGreen,
    overflow: "visible",
    shadowColor: colors.deepForest,
    shadowOffset: { width: 0, height: -2 },
    // shadowOpacity: 0.05,
    // shadowRadius: 10,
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

  stepsRow: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 5,
    flexWrap: "wrap",
  },

  step: {
    flex: 1,
    minWidth: 200,
    maxWidth: 200,
  },

  imageWrapper: {
    width: "100%",
    height: 200,
    marginBottom: 20,
    alignItems: "flex-start",
    justifyContent: "center",
    
  },

  stepImage: {
    width: 150,
    height: 150,
  },

  stepTitle: {
    minHeight: 48,
    marginBottom: 8,
    color: theme.colors.textPrimary,
    display: "flex",
    alignItems: "center"
  },

  stepDesc: {
    fontSize: 16,
    lineHeight: 22,
    color: theme.colors.textSecondary,
  },
  shadow: {
    width: "100%",
    shadowColor: colors.deepForest,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    zIndex: 2,
  }
};
