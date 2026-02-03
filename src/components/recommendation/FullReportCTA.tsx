import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function CTASection({ onPress }: { onPress?: () => void }) {
  return (
    <View style={styles.wrapper}>
      <Text variant="h1" style={styles.title}>
        Want to dive deeper?
      </Text>

      <Text muted style={styles.subtitle}>
        Create an account to unlock a Pro Report with verified soil chemistry,
        horizon-level structure, and zone-specific recommendations. Pro reports
        are generated on demand using advanced analysis designed for homeowners
        who want precision, not guesswork.
      </Text>

      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text variant="h3" style={styles.buttonText}>
          Create an Account to Unlock Pro →
        </Text>
      </TouchableOpacity>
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
  },

  subtitle: {
    textAlign: "center",
    fontSize: 16,
    lineHeight: 25,
    maxWidth: 450,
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
