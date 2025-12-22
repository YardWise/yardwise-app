import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

const PROVIDERS = ["Google", "Apple", "Microsoft"];

export default function AuthProviders() {
  return (
    <View style={styles.wrapper}>
      {PROVIDERS.map(p => (
        <Pressable key={p} style={styles.button}>
          <Text variant="body">Continue with {p}</Text>
        </Pressable>
      ))}

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text variant="caption">OR</Text>
        <View style={styles.line} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 24,
  },
  button: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.sageGreen,
    alignItems: "center",
    marginBottom: 12,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.sageGreen,
    opacity: 0.4,
  },
});
