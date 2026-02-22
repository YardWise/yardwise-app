import React from "react";
import {
  Image,
  Platform,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

const OWL_IMAGE = require("../../../assets/images/about/yardwise-owl-searching.png");

export default function AboutHeader() {
  const { width } = useWindowDimensions();

  const isWeb = Platform.OS === "web";
  const isMobile = isWeb ? width < 900 : width < 768;

  const webClip =
    isWeb && !isMobile
      ? ({
          clipPath:
            "polygon(50% 0%, 78% 8%, 100% 35%, 92% 72%, 60% 100%, 22% 92%, 0% 60%, 8% 22%)",
        } as any)
      : null;

  return (
    <View style={[styles.section, isMobile && styles.sectionMobile]}>
      <View style={styles.container}>
        <View style={[styles.row, isMobile && styles.rowMobile]}>
          {/* LEFT COLUMN */}
          <View style={[styles.leftColumn, isMobile && styles.leftColumnMobile]}>
            <Text variant="h2" style={styles.title}>
              Our Mission
            </Text>

            <Text style={styles.description}>
              To help homeowners make better decisions by providing clear, honest information about their soil.
            </Text>

            <Text style={styles.description}>
              We believe good outcomes come from understanding, not pressure, guesswork, or generic advice. 
              YardWise exists to translate environmental information into guidance people can trust, so lawns are built thoughtfully, sustainably, and over time.
            </Text>
          </View>

          {/* RIGHT COLUMN */}
          <View
            style={[
              styles.rightColumn,
              isMobile && styles.rightColumnMobile,
            ]}
          >
            {/* ✅ MOBILE: clipped wrapper */}
            {isMobile ? (
              <View style={styles.mobileImageWrapper}>
                <Image
                  source={OWL_IMAGE}
                  resizeMode="contain"
                  style={styles.aboutImage}
                />
              </View>
            ) : (
              /* ✅ DESKTOP: unchanged */
              <Image
                source={OWL_IMAGE}
                resizeMode="contain"
                style={[styles.aboutImage, webClip]}
              />
            )}
          </View>
        </View>

        {/* SEPARATOR */}
        <View style={[styles.separatorWrapper, isMobile && styles.separatorWrapperMobile]}>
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

  sectionMobile: {
    paddingTop: 88,
    paddingBottom: 40,
  },

  container: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: theme.spacing.xl,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: theme.spacing.xl,
  },

  rowMobile: {
    flexDirection: "column",
    alignItems: "stretch",
  },

  leftColumn: {
    flex: 1,
    maxWidth: 560,
    paddingBottom: theme.spacing.xl,
  },

  leftColumnMobile: {
    width: "100%",
    maxWidth: undefined,
    paddingBottom: theme.spacing.lg,
  },

  rightColumn: {
    flex: 1,
    alignItems: "flex-end",
  },

  rightColumnMobile: {
    width: "100%",
    alignItems: "center",
  },

  title: {
    marginBottom: theme.spacing.xxl,
  },

  description: {
    maxWidth: 560,
    lineHeight: 24,
    marginBottom: theme.spacing.sm,
    color: theme.colors.textSecondary,
  },

  /* 🔑 Mobile-only clipping container */
  mobileImageWrapper: {
    width: "100%",
    borderRadius: 24,
    overflow: "hidden",
  },

  aboutImage: {
    width: "100%",
    height: 320,
    transform: [{ scale: 0.985 }],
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
    height: 2,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
});
