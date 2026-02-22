import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

/* ───────────────────────────────────────────────
   Types
─────────────────────────────────────────────── */

type FeatureProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  desc: string;
  isMobile: boolean;
};

type DividerProps = {
  isMobile: boolean;
};

/* ───────────────────────────────────────────────
   Component
─────────────────────────────────────────────── */

export default function ValueProps() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={styles.shadowTopWrapper}>
      <View style={styles.shadowBottomWrapper}>
        <View style={[styles.contentWrapper, isMobile && styles.contentWrapperMobile]}>
          <View
            style={[
              styles.row,
              isMobile && styles.rowMobile,
            ]}
          >
            <Feature
              icon="flash-outline"
              title="Fast Insights"
              desc="Instant soil scoring using real data."
              isMobile={isMobile}
            />

            <Divider isMobile={isMobile} />

            <Feature
              icon="flask-outline"
              title="Science-Based"
              desc="We analyze horizons, drainage, texture, OM, and slope."
              isMobile={isMobile}
            />

            <Divider isMobile={isMobile} />

            <Feature
              icon="leaf-outline"
              title="Personalized"
              desc="Your lawn plan adapts to your exact soil conditions."
              isMobile={isMobile}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

/* ───────────────────────────────────────────────
   Subcomponents
─────────────────────────────────────────────── */

function Feature({ icon, title, desc, isMobile }: FeatureProps) {
  return (
    <View
      style={[
        styles.feature,
        isMobile && styles.featureMobile,
      ]}
    >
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

function Divider({ isMobile }: DividerProps) {
  return (
    <View
      style={[
        styles.divider,
        isMobile && styles.dividerMobile,
      ]}
    />
  );
}

/* ───────────────────────────────────────────────
   Styles
─────────────────────────────────────────────── */

const styles = StyleSheet.create({
  // Top shadow
  shadowTopWrapper: {
    width: "100%",
    backgroundColor: "transparent",
    shadowColor: theme.colors.deepForest,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    zIndex: 2,
  },

  // Bottom shadow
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

  // Content band
  contentWrapper: {
    width: "100%",
    paddingVertical: 50,
    alignItems: "center",
    backgroundColor: theme.colors.soilDark + "10",
  },

  contentWrapperMobile: {
    paddingVertical: 32,
  },

  // Desktop / tablet row
  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 40,
  },

  // Mobile stack
  rowMobile: {
    flexDirection: "column",
    gap: 28,
    paddingHorizontal: 20,
  },

  // Feature card
  feature: {
    width: 240,
    alignItems: "center",
  },

  // Mobile feature card
  featureMobile: {
    width: "100%",
    maxWidth: 420,
  },

  // Vertical divider
  divider: {
    width: 1,
    backgroundColor: theme.colors.neutralGrey,
    opacity: 0.4,
  },

  // Horizontal divider (mobile)
  dividerMobile: {
    width: "100%",
    height: 1,
    marginVertical: 4,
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