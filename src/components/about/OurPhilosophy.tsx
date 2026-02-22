import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { Text } from "../UI/Text";

export default function PhilosophySection() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={[styles.wrapper, isMobile && styles.wrapperMobile]}>
      <Text variant="h2" style={styles.heading}>
        Our Philosophy
      </Text>

      <View style={[styles.row, isMobile && styles.rowMobile]}>
        <Text variant="h3" style={[styles.lead, isMobile && styles.leadMobile]}>
          Good decisions start with good information.
        </Text>

        <Text muted style={styles.body}>
          YardWise is built around a simple belief: when people understand
          their soil, they make better choices. Better choices lead to less
          waste, fewer unnecessary treatments, and healthier lawns over time.
        </Text>
      </View>

      <Text style={[styles.subhead, isMobile && styles.subheadMobile]}>
        We focus on outcomes that matter:
      </Text>

      <View style={[styles.iconRow, isMobile && styles.iconRowMobile]}>
        <TrustBenefit
          icon="leaf-outline"
          title="Reducing waste"
          isMobile={isMobile}
        />

        <TrustBenefit
          icon="remove-circle-outline"
          title="Preventing unnecessary treatments"
          isMobile={isMobile}
        />

        <TrustBenefit
          icon="trending-up-outline"
          title="Helping homeowners build healthier lawns gradually"
          isMobile={isMobile}
        />
      </View>

      <View style={[styles.emphasisRow, isMobile && styles.emphasisRowMobile]}>
        <Text style={styles.emphasis}><b>Not overnight fixes.</b></Text>
        <Text style={styles.emphasis}><b>Not miracle products.</b></Text>
      </View>

      <View style={styles.separatorWrapper}>
        <View style={styles.separator} />
      </View>
    </View>
  );
}

function TrustBenefit({ icon, title, isMobile }) {
  if (isMobile) {
    return (
      <View style={styles.benefitMobile}>
        <View style={styles.benefitMobileIconWrap}>
          <Ionicons name={icon} size={24} color={colors.canvasIvory} />
        </View>
        <Text style={styles.bTitleMobile}>{title}</Text>
      </View>
    );
  }

  return (
    <View style={styles.benefit}>
      <Ionicons
        name={icon}
        size={32}
        color={colors.canvasIvory}
        style={{ marginBottom: 10 }}
      />
      <Text style={styles.bTitleDark}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    paddingVertical: 70,
    paddingHorizontal: 20,
    alignItems: "center",
  },

  wrapperMobile: {
    paddingVertical: 48,
    paddingHorizontal: 24,
  },

  heading: {
    textAlign: "center",
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 25,
    flexWrap: "wrap",
    maxWidth: 900,
    width: "100%",
  },

  rowMobile: {
    flexDirection: "column",
    gap: 12,
  },

  subhead: {
    margin: 20,
    textAlign: "center",
  },

  subheadMobile: {
    marginTop: 24,
    marginBottom: 16,
    marginHorizontal: 0,
  },

  lead: {
    marginBottom: 12,
    fontSize: 18,
  },

  leadMobile: {
    fontSize: 17,
    marginBottom: 8,
  },

  body: {
    lineHeight: 22,
    maxWidth: 460,
  },

  /* Desktop benefit card */
  benefit: {
    width: 220,
    alignItems: "center",
    marginBottom: spacing.lg,
    backgroundColor: colors.deepForest,
    padding: 18,
    borderRadius: 16,
    shadowColor: colors.moss,
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    justifyContent: "center",
  },

  /* Mobile benefit row */
  benefitMobile: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: colors.deepForest,
    padding: 16,
    borderRadius: 12,
    shadowColor: colors.moss,
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  benefitMobileIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  bTitleDark: {
    color: colors.canvasIvory,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 10,
  },

  bTitleMobile: {
    color: colors.canvasIvory,
    fontWeight: "600",
    flex: 1,
    lineHeight: 20,
  },

  iconRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 24,
    flexWrap: "wrap",
    maxWidth: 900,
    width: "100%",
    marginBottom: 16,
  },

  iconRowMobile: {
    flexDirection: "column",
    gap: 10,
    alignItems: "stretch",
  },

  emphasisRow: {
    flexDirection: "row",
    gap: 24,
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 8,
  },

  emphasisRowMobile: {
    flexDirection: "column",
    gap: 8,
    alignItems: "center",
  },

  emphasis: {
    marginTop: 10,
    textAlign: "center",
  },

  separatorWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 60,
  },

  separator: {
    width: 80,
    height: 3,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
});
