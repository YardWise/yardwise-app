import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function ProductCTA({ onPress }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.innerWrapper}>
        <Pressable style={styles.button} onPress={onPress}>
          <Text style={styles.buttonText}>See Soil-Matched Products →</Text>
        </Pressable>

        <Text style={styles.caption}>
          Browse soil amendments, grass seed, and care items selected specifically
          for the unique conditions of your yard.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    paddingHorizontal: theme.spacing.xl,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.xxxl,
    width: "100%",
  },
  innerWrapper: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    maxWidth: 1100,
    width: "100%",
  },

  button: {
    backgroundColor: theme.colors.green,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },

  buttonText: {
    color: theme.colors.textWhite,
    fontSize: theme.typography.body.fontSize,
    fontWeight: "600",
  },

  caption: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
    lineHeight: 22,
    maxWidth: 520,
  },
});
