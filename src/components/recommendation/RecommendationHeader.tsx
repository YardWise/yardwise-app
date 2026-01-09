import React from "react";
import {
  Image,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function RecommendationHeader({ geocode, scores }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  return (
    <View style={styles.section}>
      <View style={styles.container}>
        <View
          style={[
            styles.row,
            isMobile && styles.rowMobile, // ✅ only change on mobile
          ]}
        >
          {/* LEFT COLUMN (unchanged on desktop) */}
          <View
            style={[
              styles.leftColumn,
              isMobile && styles.leftColumnMobile,
            ]}
          >
            <Text variant="h2" style={styles.title}>
              Your Detailed Report
            </Text>

            <Text style={styles.description}>
              An organized view of your soil insights and personalized lawn
              guidance. This report distills complex soil data into clear,
              practical explanations tailored to your property.
            </Text>

            <Text style={styles.description}>
              Each section is designed to help you understand the conditions
              beneath your yard and how they influence growth.
            </Text>

            <Text style={styles.description}>
              Use these insights to make informed decisions and build a
              healthier, more resilient lawn over time.
            </Text>
          </View>

          {/* RIGHT COLUMN */}
          <View
            style={[
              styles.rightColumn,
              isMobile && styles.rightColumnMobile,
            ]}
          >
            <Image
              /* 🔧 Reliable placeholder — you will replace this */
              source={require("../../../assets/images/landing/yardwise-reports-trans.png")}
              style={[
                styles.reportImage,
                isMobile && styles.reportImageMobile,
              ]}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Separator (unchanged) */}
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
    backgroundColor: theme.colors.bg,
    width: "100%",
  },

  container: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: theme.spacing.xl,
  },

  /* ---------- Layout ---------- */

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center", // 🔒 unchanged
  },

  rowMobile: {
    flexDirection: "column-reverse", // ✅ stack only
  },

  leftColumn: {
    flex: 1,
    maxWidth: 560,
    paddingBottom: theme.spacing.xl,
  },

  leftColumnMobile: {
    maxWidth: "100%",
    paddingBottom: theme.spacing.lg,
  },

  rightColumn: {
    flex: 1,
    alignItems: "flex-end", // 🔒 unchanged
  },

  rightColumnMobile: {
    alignItems: "center", // ✅ center image on mobile
  },

  /* ---------- Typography ---------- */

  title: {
    marginBottom: theme.spacing.xxl,
  },

  description: {
    fontSize: 16,
    color: "#4a5a53",
    maxWidth: 560,
    lineHeight: 24,
    marginBottom: theme.spacing.sm,
  },

  /* ---------- Image ---------- */

  reportImage: {
    width: 400,   
    height: 300,
    borderRadius: 16,
  },

  reportImageMobile: {
    marginBottom: theme.spacing.xxl + 20,
  },

  /* ---------- Separator ---------- */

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
