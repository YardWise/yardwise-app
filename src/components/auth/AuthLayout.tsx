import React from "react";
import { Image, StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";
import AuthCard from "./AuthCard";

const FEATURES = [
  "Personalized soil health reports",
  "Custom lawn care recommendations",
  "Report history & progress tracking",
];

interface AuthLayoutProps {
  onExit: () => void;
}

export default function AuthLayout({ onExit }: AuthLayoutProps) {
  const { width, height } = useWindowDimensions();
  const isDesktop = width >= 900;

  return (
    <View
      style={[
        styles.root,
        isDesktop && { flexDirection: "row", minHeight: height },
      ]}
    >
      {/* ── LEFT: Brand panel (desktop only) ── */}
      {isDesktop && (
        <View style={styles.brandPanel}>
          {/* Decorative background circles */}
          <View style={styles.decoCircleLg} pointerEvents="none" />
          <View style={styles.decoCircleSm} pointerEvents="none" />

          <View style={styles.brandInner}>
            {/* Logo */}
            <View style={styles.logoRow}>
              <Image
                source={require("../../../assets/images/layout/yardwise-owl-trans.png")}
                style={styles.logoImage}
                resizeMode="contain"
              />
              <Text style={styles.logoText}>YardWise</Text>
            </View>

            {/* Headline */}
            <Text style={styles.headline}>
              Your yard,{"\n"}intelligently{"\n"}cared for.
            </Text>

            {/* Feature list */}
            <View>
              {FEATURES.map((feat, i) => (
                <View key={i} style={styles.featureRow}>
                  <View style={styles.checkBadge}>
                    <Text style={styles.checkMark}>✓</Text>
                  </View>
                  <Text style={styles.featureText}>{feat}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}

      {/* ── RIGHT: Form panel ── */}
      <View style={[styles.formPanel, isDesktop && styles.formPanelDesktop]}>
        {/* Mobile logo bar */}
        {!isDesktop && (
          <View style={styles.mobileHeader}>
            <Image
              source={require("../../../assets/images/layout/yardwise-owl-trans.png")}
              style={styles.logoImageSm}
              resizeMode="contain"
            />
            <Text style={styles.mobileLogoText}>YardWise</Text>
          </View>
        )}

        {/* Centered form */}
        <View style={styles.formCenter}>
          <AuthCard />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  /* ── Brand Panel ── */
  brandPanel: {
    width: "42%",
    backgroundColor: theme.colors.deepForest,
    overflow: "hidden",
    position: "relative",
  },
  brandInner: {
    flex: 1,
    paddingHorizontal: 52,
    paddingVertical: 64,
    justifyContent: "center",
    zIndex: 1,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 64,
  },
  logoImage: {
    width: 36,
    height: 36,
    marginRight: 10,
  },
  logoImageSm: {
    width: 30,
    height: 30,
    marginRight: 8,
  },
  logoText: {
    fontSize: 20,
    fontWeight: "700",
    color: theme.colors.titleOnDark,
    letterSpacing: 0.2,
  },
  headline: {
    fontSize: 38,
    fontWeight: "800",
    color: theme.colors.titleOnDark,
    lineHeight: 50,
    marginBottom: 44,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 18,
  },
  checkBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(167, 199, 161, 0.22)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    marginTop: 3,
  },
  checkMark: {
    color: theme.colors.sageGreen,
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 14,
  },
  featureText: {
    color: theme.colors.mutedOnDark,
    fontSize: 16,
    lineHeight: 26,
    flex: 1,
  },
  decoCircleLg: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: theme.colors.sageGreen,
    opacity: 0.07,
    bottom: -100,
    right: -100,
  },
  decoCircleSm: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: theme.colors.moss,
    opacity: 0.1,
    top: -60,
    left: -40,
  },

  /* ── Form Panel ── */
  formPanel: {
    flex: 1,
    backgroundColor: "#FAFAF8",
  },
  formPanelDesktop: {
    justifyContent: "center",
  },
  mobileHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 18,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  mobileLogoText: {
    fontSize: 19,
    fontWeight: "700",
    color: theme.colors.deepForest,
    letterSpacing: 0.2,
  },
  formCenter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
});
