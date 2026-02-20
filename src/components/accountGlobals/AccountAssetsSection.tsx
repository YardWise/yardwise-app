import { Platform, Pressable, StyleSheet, View, useWindowDimensions } from "react-native";
import { colors } from "../../theme/colors";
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
}: AccountAssetsSectionProps) {
  const { width } = useWindowDimensions();
  const isMobile = width < 600;

  return (
    <View style={[styles.grid, isMobile && styles.gridMobile]}>
      <StatCard
        count={addressCount}
        label="Saved addresses"
        actionLabel={addressCount > 0 ? "Manage" : "Add address"}
        onPress={onManageAddresses}
      />
      <StatCard
        count={reportCount}
        label="Reports"
        actionLabel={reportCount > 0 ? "View reports" : "Generate report"}
        onPress={onViewReports}
      />
    </View>
  );
}

function StatCard({
  count,
  label,
  actionLabel,
  onPress,
}: {
  count: number;
  label: string;
  actionLabel: string;
  onPress: () => void;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.count}>{count}</Text>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        onPress={onPress}
        style={({ hovered }) => [
          styles.action,
          Platform.OS === "web" && hovered && { opacity: 0.6 },
        ]}
      >
        <Text style={styles.actionText}>{actionLabel} →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    gap: 12,
  },

  gridMobile: {
    flexDirection: "column",
  },

  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 4,
  },

  count: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.deepForest,
    lineHeight: 34,
  },

  label: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 10,
  },

  action: {
    alignSelf: "flex-start",
  },

  actionText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.deepForest,
  },
});
