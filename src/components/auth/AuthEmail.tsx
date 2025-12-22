import React from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function AuthEmail() {
  return (
    <View>
      <TextInput
        placeholder="Email address"
        placeholderTextColor={theme.colors.moss}
        style={styles.input}
      />

      <Pressable style={styles.cta}>
        <Text variant="body" style={styles.ctaText}>
          Continue
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.sageGreen,
    marginBottom: 16,
  },
  cta: {
    backgroundColor: theme.colors.deepForest,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  ctaText: {
    color: "#fff",
  },
});
