import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { typography } from "../../theme/typography";
import { Text } from "../UI/Text";

export function ReportSection({
  title,
  children,
  variant = "default",
}) {
  const isDark = variant === "dark";

  return (
    <View
      style={[
        styles.section,
        isDark && styles.sectionDark,
      ]}
    >
      <Text
        style={[
          styles.title,
          isDark && styles.titleDark,
        ]}
      >
        {title}
      </Text>

      <View style={styles.content}>{children}</View>
    </View>
  );
}
const styles = StyleSheet.create({
  section: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingVertical: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: spacing.lg,
  },

  sectionDark: {
    borderBottomColor: "rgba(255, 255, 255, 0.18)",
  },

  title: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },

  titleDark: {
    color: "rgba(255, 255, 255, 0.92)",
  },

  content: {
    gap: spacing.xs,
  },
});
