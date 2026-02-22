import { router } from "expo-router";
import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Button } from "../UI/Button";
import { Text } from "../UI/Text";

export default function CTASection({ onPress }: { onPress?: () => void }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={[styles.wrapper, isMobile && styles.wrapperMobile]}>
      <Text
        variant="h1"
        style={[styles.title, isMobile && styles.titleMobile]}
      >
        Ready to Understand Your Soil?
      </Text>

      <Text muted style={styles.subtitle}>
        Your soil has a story. Let's uncover it and build a healthier, greener
        yard.
      </Text>

      <Button
        title="Start My Soil Check"
        analyticsEvent="rec_cta_clicked"
        analyticsParams={{
          billing: "none",
          location: "Landing Page",
        }}
        onPress={() => router.push("/recommend")}
        fullWidth={isMobile}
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
  },

  wrapperMobile: {
    paddingVertical: 60,
    paddingHorizontal: 24,
  },

  title: {
    textAlign: "center",
    marginBottom: 12,
    color: theme.colors.deepForest,
    fontSize: 28,
  },

  titleMobile: {
    fontSize: 24,
  },

  subtitle: {
    textAlign: "center",
    fontSize: 17,
    lineHeight: 24,
    maxWidth: 340,
    marginBottom: 30,
  },
});
