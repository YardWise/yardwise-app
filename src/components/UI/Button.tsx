import React from "react";
import { ActivityIndicator, StyleSheet, TouchableOpacity } from "react-native";
import { theme } from "../../theme";
import { Text } from "./Text"; // <-- make sure this is imported

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export const Button: React.FC<Props> = ({ title, onPress, loading, disabled }) => {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[styles.button, isDisabled && styles.disabled]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors.textWhite} />
      ) : (
        <Text variant="button">
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 20,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    alignItems: "center",
    backgroundColor: theme.colors.moss,
    color: theme.colors.textWhite
  },

  disabled: {
    opacity: 0.5,
  },
});
