import React from "react";
import { ActivityIndicator, StyleSheet, TouchableOpacity } from "react-native";
import { trackEvent } from "../../services/analytics";
import { theme } from "../../theme";
import { Text } from "./Text";

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;

  /** Analytics (optional) */
  analyticsEvent?: string;
  analyticsParams?: Record<string, any>;
};

export const Button: React.FC<Props> = ({
  title,
  onPress,
  loading,
  disabled,
  analyticsEvent,
  analyticsParams,
}) => {
  const isDisabled = disabled || loading;

  const handlePress = () => {
    if (analyticsEvent) {
      trackEvent(analyticsEvent, {
        label: title,
        ...analyticsParams,
      });
    }

    onPress();
  };

  return (
    <TouchableOpacity
      style={[styles.button, isDisabled && styles.disabled]}
      onPress={handlePress}
      disabled={isDisabled}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors.textWhite} />
      ) : (
        <Text variant="button" style={styles.label}>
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

    // ✅ KEY FIX — ensures true vertical centering
    justifyContent: "center",

    backgroundColor: theme.colors.moss,
  },

  label: {
    // ✅ Optical centering fix (safe, scoped to Button only)
    lineHeight: 20,
  },

  disabled: {
    opacity: 0.5,
  },
});
