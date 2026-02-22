import { router } from "expo-router";
import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Button } from "../UI/Button";
import { Text } from "../UI/Text";

function handleStartSoilCheck() {
  router.push("/recommend");
}

export default function HowItWorksCTA({ onPress }: { onPress?: () => void }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={[styles.wrapper, isMobile && styles.wrapperMobile]}>
      <Text variant="h2" style={styles.heading}>
        See what your soil supports.
      </Text>

      <Text style={styles.body}>
        Enter your address to view your soil profile and understand what
        actually works for your lawn.
      </Text>

      <View style={styles.buttonRow}>
        <Button
          style={styles.buttonDark}
          title="Check Your Soil"
          onPress={handleStartSoilCheck}
          analyticsEvent="rec_cta_click"
          analyticsParams={{
            cta: "check_your_soil",
            location: "How It Works",
            intent: "soil_recommendation",
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    paddingTop: 120,
    paddingBottom: 120,
    paddingHorizontal: 24,
    alignItems: "center",
    backgroundColor: theme.colors.canvasIvory,
  },

  wrapperMobile: {
    paddingTop: 56,
    paddingBottom: 72,
  },

  heading: {
    textAlign: "center",
    marginBottom: 16,
    color: theme.colors.textPrimary,
  },

  body: {
    maxWidth: 460,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
    color: theme.colors.textSecondary,
  },

  buttonRow: {
    marginTop: 4,
  },

  buttonDark: {
    backgroundColor: theme.colors.deepForest,
  },
});
