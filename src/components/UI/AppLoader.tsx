import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { theme } from "../../theme";
import Screen from "../Layout/Screen";
import { Text } from "./Text";

interface AppLoaderProps {
  message?: string;
}

export default function AppLoader({
  message = "Loading…",
}: AppLoaderProps) {
  const { height } = useWindowDimensions();

  return (
    <Screen>
      <View style={[styles.center, { height }]}>
        <ActivityIndicator
          size="large"
          color={theme.colors.moss}
        />

        {message && (
          <Text muted style={styles.message}>
            {message}
          </Text>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    transform: [{ translateY: -32 }],
  },
  message: {
    marginTop: theme.spacing.md,
    textAlign: "center",
  },
});
