import React, { useState } from "react";
import { Linking, Platform, Pressable, StyleSheet, View } from "react-native";
import { OAUTH_PROVIDERS } from "../../services/authApi";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

const PROVIDER_META: Record<string, { color: string; initial: string }> = {
  google: { color: "#4285F4", initial: "G" },
  microsoft: { color: "#00A4EF", initial: "M" },
};

export default function AuthProviders() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <View style={styles.wrapper}>
      {Object.entries(OAUTH_PROVIDERS).map(([key, provider]) => {
        const meta = PROVIDER_META[key] ?? {
          color: theme.colors.moss,
          initial: provider.label[0],
        };
        const isHovered = hovered === key;

        return (
          <Pressable
            key={key}
            onPress={() => Linking.openURL(provider.url)}
            onHoverIn={
              Platform.OS === "web" ? () => setHovered(key) : undefined
            }
            onHoverOut={
              Platform.OS === "web" ? () => setHovered(null) : undefined
            }
            style={[
              styles.button,
              isHovered && styles.buttonHovered,
              Platform.OS === "web" && ({ cursor: "pointer" } as any),
            ]}
          >
            {/* Provider initial badge */}
            <View
              style={[
                styles.badge,
                { backgroundColor: meta.color + "18" },
              ]}
            >
              <Text style={[styles.badgeText, { color: meta.color }]}>
                {meta.initial}
              </Text>
            </View>

            {/* Label — centered between badge and spacer */}
            <Text style={styles.buttonLabel}>
              Continue with {provider.label}
            </Text>

            {/* Spacer to visually center the label */}
            <View style={styles.badgeSpacer} />
          </Pressable>
        );
      })}

      {/* OR divider */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>or continue with email</Text>
        <View style={styles.dividerLine} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 4,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: "#FFFFFF",
    marginBottom: 10,
  },
  buttonHovered: {
    backgroundColor: "#F7F6F4",
    borderColor: "#C8C8C4",
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeSpacer: {
    width: 28,
    marginLeft: 12,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 16,
  },
  buttonLabel: {
    flex: 1,
    textAlign: "center",
    fontSize: 15,
    fontWeight: "500",
    color: theme.colors.textPrimary,
    marginLeft: 12,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 4,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.border,
  },
  dividerText: {
    fontSize: 12,
    color: theme.colors.muted,
    marginHorizontal: 12,
  },
});
