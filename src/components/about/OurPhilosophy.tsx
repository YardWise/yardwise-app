import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { Text } from "../UI/Text";

export default function PhilosophySection() {
  return (
    <View style={styles.wrapper}>

      {/* Section Title */}
      <Text variant="h2" style={styles.heading}>
        Our Philosophy
      </Text>

      <View style={styles.row}>
        <Text variant="h3" style={styles.lead}>
          Good decisions start with good information.
        </Text>

        <Text muted style={styles.body}>
          YardWise is built around a simple belief: when people understand
          their soil, they make better choices. Better choices lead to less
          waste, fewer unnecessary treatments, and healthier lawns over time.
        </Text>
      </View>

      <View>
        <Text style={styles.subhead}>
          We focus on outcomes that matter:
        </Text>

        <View style={[styles.row, styles.iconRow ]}>
          <TrustBenefit
            icon="leaf-outline"
            title="Reducing waste"
          />

          <TrustBenefit
            icon="remove-circle-outline"
            title="Preventing unnecessary treatments"
          />

          <TrustBenefit
            icon="trending-up-outline"
            title="Helping homeowners build healthier lawns gradually"
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.emphasis}><b>Not overnight fixes.</b></Text>
          <Text style={styles.emphasis}><b>Not miracle products.</b></Text>
        </View>

      </View>


      {/* MINIMAL SEPARATOR */}
      <View style={styles.separatorWrapper}>
        <View style={styles.separator} />
      </View>

    </View>
  );
}


function TrustBenefit({ icon, title, desc }) {
  return (
    <View style={styles.benefit}>
      <Ionicons
        name={icon}
        size={32}
        color={colors.canvasIvory}
        style={{ marginBottom: 10 }}
      />

      <Text style={styles.bTitleDark}>
        {title}
      </Text>

      <Text style={styles.bDescDark}>
        {desc}
      </Text>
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

  heading: {
    textAlign: "center",
    marginBottom: 20,
    // color: theme.colors.deepForest,
  },

  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 25,
    flexWrap: "wrap",
    maxWidth: 900,
    width: "100%",
  },

  iconRow: {
    gap: 50,
    marginTop: 20,
    marginBottom: 30,
  },

  left: {
    maxWidth: 360,
  },

  right: {
    maxWidth: 420,
  },

  subhead: {
    margin: 20,
    textAlign: "center",
  },

  outcome: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  lead: {
    marginBottom: 12,
    fontSize: 18,
    // color: theme.colors.deepForest,
  },

  body: {
    lineHeight: 22,
  },

  emphasis: {
    marginTop: 10,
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
  benefit: {
    width: 220,
    alignItems: "center",
    marginBottom: spacing.lg,
    backgroundColor: colors.deepForest,
    padding: 18,
    borderRadius: 16,
    minWidth: 250,             
    shadowColor: colors.moss,
    shadowOpacity: .35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    justifyContent: "center"
  },
  bTitleDark: {
    color: colors.canvasIvory,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 10,
  },
  
  bDescDark: {
    color: colors.canvasIvory,
    textAlign: "center",
    lineHeight: 20,
    fontSize: 16,
  },

  shadow: {
    width: "100%",
    shadowColor: colors.deepForest,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    zIndex: 2,
  },
});
