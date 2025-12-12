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
        Unlock the <Text style={styles.italic}>Full Scientific Report</Text> for advanced soil
        metrics, horizon-level structure, zone-specific recommendations, and deeper
        agronomic analysis designed for serious lawn care enthusiasts.
      </Text>

      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text variant="h3" style={styles.buttonText}>
          Get the Full Scientific Report →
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
    fontSize: 18,
    lineHeight: 25,
    maxWidth: 450,
    marginBottom: 30,
  },

  button: {
    backgroundColor: theme.colors.deepForest,
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
  },
});
