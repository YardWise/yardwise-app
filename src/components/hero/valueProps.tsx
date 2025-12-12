import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function ValueProps() {
  return (
    <View style={styles.shadowTopWrapper}>
      <View style={styles.shadowBottomWrapper}>
        <View style={styles.contentWrapper}>
          <View style={styles.row}>
            <Feature
              icon="flash-outline"
              title="Fast Insights"
              desc="Instant soil scoring using national SSURGO + SoilGrids data."
            />

            <Divider />

            <Feature
              icon="flask-outline"
              title="Science-Based"
              desc="We analyze horizons, drainage, texture, OM, and slope."
            />

            <Divider />

            <Feature
              icon="leaf-outline"
              title="Personalized"
              desc="Your lawn plan adapts to your exact soil conditions."
            />
          </View>
        </View>
      </View>
    </View>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <View style={styles.feature}>
      <Ionicons
        name={icon}
        size={40}
        color={theme.colors.deepForest}
        style={{ marginBottom: 10 }}
      />
      <Text variant="h3" style={styles.title}>
        {title}
      </Text>
      <Text muted style={styles.desc}>
        {desc}
      </Text>
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  // ───────────────────────────────────────────────
  // TOP SHADOW WRAPPER (subtle upward shadow)
  // ───────────────────────────────────────────────
  shadowTopWrapper: {
    width: "100%",
    backgroundColor: "transparent",
    shadowColor: theme.colors.deepForest,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    zIndex: 2,
  },

  // ───────────────────────────────────────────────
  // BOTTOM SHADOW WRAPPER (bleeds into CTA)
  // ───────────────────────────────────────────────
  shadowBottomWrapper: {
    width: "100%",
    backgroundColor: "transparent",
    shadowColor: theme.colors.deepForest,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
    zIndex: 1,
  },

  // ───────────────────────────────────────────────
  // ACTUAL CONTENT WRAPPER (no shadows here)
  // ───────────────────────────────────────────────
  contentWrapper: {
    width: "100%",
    paddingVertical: 50,
    alignItems: "center",
    backgroundColor: theme.colors.soilDark + "10", // your band tint
  },

  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 40,
  },

  feature: {
    width: 240,
    alignItems: "center",
  },

  divider: {
    width: 1,
    backgroundColor: theme.colors.neutralGrey,
    opacity: 0.4,
  },

  title: {
    textAlign: "center",
    marginBottom: 6,
  },

  desc: {
    textAlign: "center",
    lineHeight: 20,
  },
});