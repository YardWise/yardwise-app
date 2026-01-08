import { Link } from "expo-router";
import {
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export interface AccountPlanCardProps {
  onBuyProReport: () => void;
  onUpgradeSubscription: () => void;
}

export function AccountPlanCard({
  onBuyProReport,
  onUpgradeSubscription,
}: AccountPlanCardProps) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  return (
    <View style={styles.card}>
      {/* Header (UNCHANGED) */}
      <View style={styles.headerRow}>
        <Text variant="h3">Plan</Text>

        <View style={[styles.planBadge, styles.freeBadge]}>
          <Text variant="caption" style={styles.freeText}>
            Free
          </Text>
        </View>
      </View>

      {/* Content */}
      <View
        style={[
          styles.contentRow,
          isMobile && styles.contentRowMobile,
        ]}
      >
        {/* Left Column */}
        <View style={styles.col}>
          <Text variant="body" style={styles.copy}>
            Need more insights? Purchase a Pro Report Credit to unlock advanced
            analysis and recommendations for an existing report.
          </Text>

          <Link href="/buy/pro-credit" asChild>
            <Pressable
              style={{
                ...styles.primaryBtn,
                ...(isMobile ? styles.buttonMobile : {}),
              }}
            >
              <Text variant="body" style={styles.primaryText}>
                Buy Pro Report Credit
              </Text>
            </Pressable>
          </Link>
        </View>

        {/* Divider (desktop only) */}
        {!isMobile && <View style={styles.divider} />}

        {/* Right Column */}
        <View style={styles.col}>
          <Text variant="body" style={styles.copy}>
            Pro Subscription unlocks unlimited advanced reports, exports, and
            insights — no credits required.
          </Text>

          <Link href="/buy/pro" asChild>
            <Pressable
              style={{
                ...styles.secondaryBtn,
                ...(isMobile ? styles.buttonMobile : {}),
              }}
            >
              <Text variant="body" style={styles.secondaryText}>
                Upgrade to Pro
              </Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    maxWidth: 1100, 
    marginTop: 14,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
    alignSelf: "center",
  },

  /* Header */
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  planBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  freeBadge: {
    backgroundColor: "rgba(0,0,0,0.05)",
  },

  freeText: {
    opacity: 0.8,
  },

  /* Content */
  contentRow: {
    flexDirection: "row", // desktop unchanged
    gap: 16,
  },

  contentRowMobile: {
    flexDirection: "column",
  },

  col: {
    flex: 1,
    gap: 12,
  },

  copy: {
    opacity: 0.85,
    lineHeight: 20,
  },

  divider: {
    width: 1,
    backgroundColor: "rgba(0,0,0,0.06)",
  },

  /* Buttons */
  primaryBtn: {
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: theme.colors.deepForest,
  },

  primaryText: {
    color: "white",
    fontWeight: "600",
  },

  secondaryBtn: {
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.deepForest,
    backgroundColor: "transparent",
  },

  secondaryText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  /* Mobile buttons */
  buttonMobile: {
    alignSelf: "stretch",
    alignItems: "center",
    marginTop: 4,
  },
});
