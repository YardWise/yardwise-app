import { router } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Button } from "../UI/Button";
import { Text } from "../UI/Text";

function handleStartSoilCheck() {
  router.push("/recommend");
}

export default function CTASection({ onPress }: { onPress?: () => void }) {
  return (
    <View style={styles.wrapper}>
      <Text variant="h1" style={styles.title}>
        Ready to Understand Your Soil?
      </Text>

      <Text muted style={styles.subtitle}>
        Your soil has a story. Let’s uncover it and build a healthier, greener
        yard.
      </Text>

      <Button
        title="Start My Soil Check"
        analyticsEvent="pricing_cta_clicked"
        analyticsParams={{
          billing: "none",
          location: "Landing Page",
        }}
        onPress={() => router.push("/recommend")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    paddingVertical: 100,
    paddingHorizontal: 30,
    alignItems: "center",
    backgroundColor: theme.colors.canvasIvory,
    // borderTopWidth: 1,
    // borderColor: theme.colors.neutralGrey + "33",
  },

  title: {
    textAlign: "center",
    marginBottom: 12,
    color: theme.colors.deepForest,
    fontSize: 28,
  },

  subtitle: {
    textAlign: "center",
    fontSize: 17,
    lineHeight: 22,
    maxWidth: 320,
    marginBottom: 30,
  },

  button: {
    backgroundColor: theme.colors.deepForest,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 12,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
  },
});
