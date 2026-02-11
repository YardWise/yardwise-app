import { Pressable, StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export interface AccountAssetsSectionProps {
  addressCount: number;
  reportCount: number;
  onManageAddresses: () => void;
  onViewReports: () => void;
  plan?: "Free" | "Pro";
}

export function AccountAssetsSection({
  addressCount,
  reportCount,
  onManageAddresses,
  onViewReports,
  plan = "Free",
}: AccountAssetsSectionProps) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const hasAddresses = addressCount > 0;
  const hasReports = reportCount > 0;

  return (
    <View style={styles.section}>
      <View style={[styles.grid, isMobile && styles.gridMobile]}>
        {/* --- Saved Addresses --- */}
        <View style={styles.column}>
          <Text variant="h3" style={styles.title}>
            Saved addresses
          </Text>

          <Text style={styles.description}>
            {hasAddresses
              ? `You have ${addressCount} saved address${addressCount === 1 ? "" : "es"}.`
              : plan === "Pro"
                ? "No saved addresses yet. Add one to generate reports."
                : "No saved addresses yet."}
          </Text>

          <Pressable
            onPress={onManageAddresses}
            style={({ hovered }) => [
              styles.linkAction,
              hovered && styles.linkHover,
            ]}
          >
            <Text style={styles.linkText}>
              {hasAddresses ? "Manage addresses" : "Add address"} →
            </Text>
          </Pressable>
        </View>

        {/* --- Reports --- */}
        <View style={styles.column}>
          <Text variant="h3" style={styles.title}>
            Reports
          </Text>

          <Text style={styles.description}>
            {hasReports
              ? `You have ${reportCount} report${reportCount > 1 ? "s" : ""} available.`
              : plan === "Pro"
                ? "Generate a report to unlock full soil insights."
                : "Generate a soil report to track your lawn over time."}
          </Text>

          <Pressable
            onPress={onViewReports}
            style={({ hovered }) => [
              styles.linkAction,
              hovered && styles.linkHover,
            ]}
          >
            <Text style={styles.linkText}>
              {hasReports ? "View reports" : "Generate report"} →
            </Text>
          </Pressable>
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

    paddingVertical: 10,
    paddingHorizontal: 28,

    borderLeftWidth: 2,
    borderLeftColor: "rgba(46,89,57,0.12)",

    marginBottom: 10,
  },

  grid: {
    flexDirection: "row",
    gap: 64, // increase spacing slightly for breathing room
  },

  gridMobile: {
    flexDirection: "column",
    gap: 28,
  },

  column: {
    flex: 1,
    gap: 10,
  },

  title: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  description: {
    opacity: 0.7,
    fontSize: 14,
    lineHeight: 20,
  },

  linkAction: {
    marginTop: 10,
  },

  linkText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
    fontSize: 14,
  },
  linkHover: {
    opacity: 0.7,
  },
});
