import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { OAUTH_PROVIDERS } from "../../services/authApi";
import { useOAuthPopup } from "../../hooks/useOAuthPopup";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

// ─── Official brand logos as SVG data URIs ────────────────────────────────────
// Embedding inline avoids any CDN dependency or extra package.
// encodeURIComponent is available in both web and React Native JS runtimes.

const svgUri = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

const GOOGLE_LOGO = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">` +
    `<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>` +
    `<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>` +
    `<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>` +
    `<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>` +
    `</svg>`
);

const MICROSOFT_LOGO = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21">` +
    `<rect x="0" y="0" width="10" height="10" fill="#F25022"/>` +
    `<rect x="11" y="0" width="10" height="10" fill="#7FBA00"/>` +
    `<rect x="0" y="11" width="10" height="10" fill="#00A4EF"/>` +
    `<rect x="11" y="11" width="10" height="10" fill="#FFB900"/>` +
    `</svg>`
);

const PROVIDER_LOGOS: Record<string, string> = {
  google: GOOGLE_LOGO,
  microsoft: MICROSOFT_LOGO,
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function AuthProviders() {
  const { openPopup, status, error } = useOAuthPopup();
  const [hovered, setHovered] = useState<string | null>(null);

  const isLoading = status === "opening" || status === "waiting";

  return (
    <View style={styles.wrapper}>
      {Object.entries(OAUTH_PROVIDERS).map(([key, provider]) => {
        const logoUri = PROVIDER_LOGOS[key];
        const isHovered = hovered === key;

        return (
          <Pressable
            key={key}
            onPress={() => openPopup(key as keyof typeof OAUTH_PROVIDERS)}
            disabled={isLoading}
            onHoverIn={
              Platform.OS === "web" ? () => setHovered(key) : undefined
            }
            onHoverOut={
              Platform.OS === "web" ? () => setHovered(null) : undefined
            }
            style={[
              styles.button,
              isHovered && !isLoading && styles.buttonHovered,
              isLoading && styles.buttonDisabled,
              Platform.OS === "web" &&
                ({ cursor: isLoading ? "default" : "pointer" } as any),
            ]}
          >
            {/* Logo badge */}
            <View style={styles.badge}>
              {isLoading ? (
                <ActivityIndicator size="small" color={theme.colors.muted} />
              ) : logoUri ? (
                <Image
                  source={{ uri: logoUri }}
                  style={styles.logo}
                  resizeMode="contain"
                />
              ) : (
                /* Fallback: provider initial if logo somehow missing */
                <Text style={styles.fallbackInitial}>
                  {provider.label[0]}
                </Text>
              )}
            </View>

            {/* Label — centred between badge and spacer */}
            <Text
              style={[
                styles.buttonLabel,
                isLoading && styles.buttonLabelMuted,
              ]}
            >
              {isLoading
                ? "Opening sign-in window…"
                : `Continue with ${provider.label}`}
            </Text>

            {/* Mirror spacer keeps the label visually centred */}
            <View style={styles.badgeSpacer} />
          </Pressable>
        );
      })}

      {/* Popup-blocked / timeout / provider error */}
      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* OR divider */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>or continue with email</Text>
        <View style={styles.dividerLine} />
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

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
  buttonDisabled: {
    opacity: 0.6,
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 7,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 18,
    height: 18,
  },
  fallbackInitial: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.colors.textSecondary,
  },
  badgeSpacer: {
    width: 28,
    marginLeft: 12,
  },
  buttonLabel: {
    flex: 1,
    textAlign: "center",
    fontSize: 15,
    fontWeight: "500",
    color: theme.colors.textPrimary,
    marginLeft: 12,
  },
  buttonLabelMuted: {
    color: theme.colors.muted,
  },
  errorBox: {
    backgroundColor: "#FEF2F2",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  errorText: {
    fontSize: 13,
    color: theme.colors.error,
    lineHeight: 18,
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
