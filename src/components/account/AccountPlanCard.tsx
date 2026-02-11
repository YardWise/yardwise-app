import { Link } from "expo-router";
import {
  Platform,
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
    <View style={styles.section}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text variant="h3" style={styles.title}>
          Plan
        </Text>
        <Text style={styles.planLabel}>Free plan</Text>
      </View>

      {/* Content */}
      <View style={[styles.grid, isMobile && styles.gridMobile]}>
        {/* Left */}
        <View style={styles.col}>
          <Text style={styles.copy}>
            Purchase a Pro Report Credit to unlock advanced analysis and
            recommendations for an existing report.
          </Text>

          <Link href="/buy/pro-credit" asChild>
            <Pressable
              style={({ hovered }) => [
                styles.linkAction,
                Platform.OS === "web" && hovered && styles.linkHover,
              ]}
            >
              {({ hovered }) => (
                <Text
                  style={[
                    styles.linkText,
                    Platform.OS === "web" && hovered && styles.linkTextHover,
                  ]}
                >
                  Buy Pro Report Credit{" "}
                  <Text
                    style={[
                      styles.arrow,
                      Platform.OS === "web" && hovered && styles.arrowHover,
                    ]}
                  >
                    →
                  </Text>
                </Text>
              )}
            </Pressable>
          </Link>
        </View>

        {/* Right */}
        <View style={styles.col}>
          <Text style={styles.copy}>
            Upgrade to Pro for unlimited advanced reports, exports, and deeper
            soil insights.
          </Text>

          <Link href="/buy/pro" asChild>
            <Pressable
              style={({ hovered }) => [
                styles.linkAction,
                Platform.OS === "web" && hovered && styles.linkHover,
              ]}
            >
              {({ hovered }) => (
                <Text
                  style={[
                    styles.linkText,
                    Platform.OS === "web" && hovered && styles.linkTextHover,
                  ]}
                >
                  Upgrade to Pro <Text style={styles.arrow}>→</Text>
                </Text>
              )}
            </Pressable>
          </Link>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingVertical: 24,
    paddingHorizontal: 28,
    borderLeftWidth: 2,
    borderLeftColor: "rgba(46,89,57,0.12)",
    marginBottom: 24,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  title: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  planLabel: {
    fontSize: 14,
    opacity: 0.6,
  },

  grid: {
    flexDirection: "row",
    gap: 64,
  },

  gridMobile: {
    flexDirection: "column",
    gap: 28,
  },

  col: {
    flex: 1,
    gap: 12,
  },

  copy: {
    opacity: 0.75,
    lineHeight: 20,
    fontSize: 14,
  },

  linkAction: {
    marginTop: 6,
  },

  linkText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
    fontSize: 14,
  },

  linkTextHover: {
    color: theme.colors.moss, // subtle color shift
  },

  arrow: {
    transitionDuration: "150ms",
  },

  arrowHover: {
    transform: [{ translateX: 4 }],
  },

  linkAction: {
    marginTop: 6,
    ...(Platform.OS === "web" && { cursor: "pointer" }),
  },

  linkHover: {
    opacity: 0.9,
  },
});
