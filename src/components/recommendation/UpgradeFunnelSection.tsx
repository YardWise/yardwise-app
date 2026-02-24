import { Ionicons } from "@expo/vector-icons";
import React, { useRef } from "react";
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { Text } from "../UI/Text";

/* ─────────────────────────────────────────
   Types
───────────────────────────────────────── */

interface Props {
  data: any;
  onPress: () => void;
}

/* ─────────────────────────────────────────
   Trust card data
───────────────────────────────────────── */

const TRUST_CARDS = (stateLabel: string) => [
  {
    icon: "navigate-outline" as const,
    title: "Address-Level Matching",
    desc: "Matched directly to your property location.",
  },
  {
    icon: "layers-outline" as const,
    title: "Observed Soil Data",
    desc: "Based on real regional soil surveys.",
  },
  {
    icon: "construct-outline" as const,
    title: "Physical Constraints",
    desc: "Accounts for drainage, compaction, and rooting limits.",
  },
  {
    icon: "sunny-outline" as const,
    title: "Climate Context",
    desc: `Adjusted for ${stateLabel} seasonal patterns.`,
  },
  {
    icon: "shield-checkmark-outline" as const,
    title: "Confidence Indicators",
    desc: "Transparent data reliability scoring.",
  },
];

const PRO_FEATURES = [
  {
    icon: "beaker-outline" as const,
    text: "Lab-verified soil chemistry — not estimated from regional averages.",
  },
  {
    icon: "layers-outline" as const,
    text: "Horizon-by-horizon soil layer breakdown across your profile.",
  },
  {
    icon: "podium-outline" as const,
    text: "Zone-specific amendment quantities, not general guidance.",
  },
  {
    icon: "analytics-outline" as const,
    text: "Precision measurement ranges replacing survey-level estimates.",
  },
];

/* ─────────────────────────────────────────
   Root component
───────────────────────────────────────── */

export default function UpgradeFunnelSection({ data, onPress }: Props) {
  const state = data?.geocode?.state ?? "";
  const stateLabel = state ? state.toUpperCase() : "your region's";

  return (
    <View style={styles.root}>
      <AuthoritySection stateLabel={stateLabel} />
      <BoundarySection />
      <ProSection onPress={onPress} />
    </View>
  );
}

/* ─────────────────────────────────────────
   1. Authority
───────────────────────────────────────── */

function AuthoritySection({ stateLabel }: { stateLabel: string }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={styles.authorityWrapper}>
      {/* Header */}
      <View style={styles.contentBlock}>
        <Text variant="h2" style={styles.authorityTitle}>
          Why This Recommendation Is Different
        </Text>
        <Text style={styles.authorityBody}>
          This recommendation is built on geospatial soil data tied directly to
          your address — not regional averages or generic lawn profiles. YardWise
          cross-references USDA soil surveys, field observations, and local
          climate records to model the specific physical conditions beneath your
          property.
        </Text>
      </View>

      {/* Trust cards */}
      <View
        style={[styles.cardsGrid, isMobile && styles.cardsGridMobile]}
      >
        {TRUST_CARDS(stateLabel).map((card) => (
          <TrustCard key={card.title} {...card} />
        ))}
      </View>
    </View>
  );
}

function TrustCard({
  icon,
  title,
  desc,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  desc: string;
}) {
  return (
    <View style={styles.card}>
      <Ionicons
        name={icon}
        size={26}
        color={colors.deepForest}
        style={styles.cardIcon}
      />
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDesc}>{desc}</Text>
    </View>
  );
}

/* ─────────────────────────────────────────
   2. Boundary
───────────────────────────────────────── */

function BoundarySection() {
  return (
    <View style={styles.boundaryWrapper}>
      <View style={styles.boundaryInner}>
        <Text style={styles.boundaryLabel}>SCOPE OF THIS REPORT</Text>
        <Text variant="h3" style={styles.boundaryTitle}>
          This Is Your Baseline.
        </Text>
        <Text style={styles.boundaryBody}>
          This report draws from publicly available soil and environmental data —
          the same sources used by agronomists and land managers. It reflects
          real conditions at your address with confidence-scored outputs.
        </Text>
        <Text style={styles.boundaryBody}>
          What it does not include: lab-verified soil chemistry, horizon-level
          structural analysis, or property-specific measurements. Those require a
          deeper analytical layer — which is what Pro is built for.
        </Text>
      </View>
    </View>
  );
}

/* ─────────────────────────────────────────
   3. Pro upgrade
───────────────────────────────────────── */

function ProSection({ onPress }: { onPress: () => void }) {
  const hoverAnim = useRef(new Animated.Value(0)).current;

  const animateCTA = (toValue: number) => {
    Animated.timing(hoverAnim, {
      toValue,
      duration: 180,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start();
  };

  const ctaBg = hoverAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["#ffffff", "#f0f5f1"],
  });

  return (
    <View style={styles.proWrapper}>
      <View style={styles.proInner}>
        <View style={styles.proContent}>
          {/* Label */}
          <Text style={styles.proLabel}>PRO ANALYSIS</Text>

          {/* Headline */}
          <Text variant="h2" style={styles.proTitle}>
            Get a Precision Soil Profile
          </Text>
          <Text style={styles.proSubtitle}>
            Pro goes beyond survey data. It layers lab-verified measurements onto
            your baseline to give you numbers you can act on directly.
          </Text>

          {/* Feature list */}
          <View style={styles.proFeatures}>
            {PRO_FEATURES.map((f) => (
              <View key={f.text} style={styles.proFeatureRow}>
                <Ionicons
                  name={f.icon}
                  size={18}
                  color={colors.greenLight}
                  style={styles.proFeatureIcon}
                />
                <Text style={styles.proFeatureText}>{f.text}</Text>
              </View>
            ))}
          </View>

          {/* CTA */}
          <Animated.View style={[styles.ctaButton, { backgroundColor: ctaBg }]}>
            <Pressable
              onPress={onPress}
              onHoverIn={() => animateCTA(1)}
              onHoverOut={() => animateCTA(0)}
              style={styles.ctaPressable}
            >
              <Text style={styles.ctaText}>Unlock My Precision Report →</Text>
            </Pressable>
          </Animated.View>

          <Text style={styles.proFootnote}>
            No credit card required to create an account.
          </Text>
        </View>
      </View>
    </View>
  );
}

/* ─────────────────────────────────────────
   Styles
───────────────────────────────────────── */

const styles = StyleSheet.create({
  root: {
    width: "100%",
  },

  contentBlock: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },

  /* ── Authority ── */

  authorityWrapper: {
    width: "100%",
    paddingTop: spacing.xxxxl,
    paddingBottom: spacing.xxl,
    backgroundColor: colors.soilDark + "0d",
    alignItems: "center",
  },

  authorityTitle: {
    marginBottom: spacing.md,
    color: colors.deepForest,
  },

  authorityBody: {
    fontSize: 16,
    lineHeight: 26,
    color: colors.textSecondary,
  },

  cardsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: spacing.lg,
    width: "100%",
    maxWidth: 1100,
    paddingHorizontal: spacing.lg,
  },

  cardsGridMobile: {
    gap: spacing.md,
  },

  card: {
    width: 210,
    minWidth: 180,
    backgroundColor: colors.sageGreen,
    borderRadius: 14,
    padding: spacing.xl,
    alignItems: "center",
    shadowColor: colors.deepForest,
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  cardIcon: {
    marginBottom: spacing.sm,
  },

  cardTitle: {
    fontWeight: "600",
    color: colors.deepForest,
    textAlign: "center",
    marginBottom: 6,
    fontSize: 14,
  },

  cardDesc: {
    color: colors.deepForest,
    textAlign: "center",
    fontSize: 13,
    lineHeight: 18,
    opacity: 0.85,
  },

  /* ── Boundary ── */

  boundaryWrapper: {
    width: "100%",
    backgroundColor: colors.canvasIvory,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.xxxl,
    alignItems: "center",
  },

  boundaryInner: {
    width: "100%",
    maxWidth: 680,
    paddingHorizontal: spacing.lg,
  },

  boundaryLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    color: colors.soil,
    marginBottom: spacing.sm,
  },

  boundaryTitle: {
    color: colors.deepForest,
    marginBottom: spacing.md,
  },

  boundaryBody: {
    fontSize: 15,
    lineHeight: 24,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },

  /* ── Pro ── */

  proWrapper: {
    width: "100%",
    backgroundColor: colors.deepForest,
    paddingTop: spacing.xxxxl,
    paddingBottom: spacing.xxxxl,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.12)",
  },

  proInner: {
    width: "100%",
    maxWidth: 1100,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
  },

  proContent: {
    width: "100%",
    maxWidth: 560,
    alignItems: "center",
  },

  proLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.4,
    color: colors.greenLight,
    marginBottom: spacing.sm,
  },

  proTitle: {
    color: colors.titleOnDark,
    textAlign: "center",
    marginBottom: spacing.md,
  },

  proSubtitle: {
    fontSize: 16,
    lineHeight: 25,
    color: colors.mutedOnDark,
    textAlign: "center",
    marginBottom: spacing.xl,
  },

  proFeatures: {
    width: "100%",
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },

  proFeatureRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
  },

  proFeatureIcon: {
    marginTop: 2,
    flexShrink: 0,
  },

  proFeatureText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: colors.subtleOnDark,
  },

  ctaButton: {
    borderRadius: 14,
    overflow: "hidden",
    width: "100%",
    marginBottom: spacing.md,
  },

  ctaPressable: {
    paddingVertical: 16,
    paddingHorizontal: spacing.xl,
    alignItems: "center",
  },

  ctaText: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.deepForest,
    letterSpacing: 0.2,
  },

  proFootnote: {
    fontSize: 12,
    color: colors.subtleOnDark,
    textAlign: "center",
  },
});
