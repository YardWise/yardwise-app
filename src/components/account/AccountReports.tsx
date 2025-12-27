import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export interface AccountReportsProps {
  count: number;
  onView: () => void;
}

export function AccountReports({ count, onView }: AccountReportsProps) {
  const hasReports = count > 0;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text variant="h3">Reports</Text>

        <Pressable onPress={onView}>
          <Text variant="caption" style={styles.viewText}>
            View
          </Text>
        </Pressable>
      </View>

      <Text variant="body" style={styles.description}>
        {hasReports
          ? `You have ${count} report${count > 1 ? "s" : ""} available.`
          : "Generate a soil report to track your lawn’s condition over time."}
      </Text>

      {!hasReports && (
        <Pressable onPress={onView} style={styles.ctaBtn}>
          <Text variant="body" style={styles.ctaText}>
            Generate report
          </Text>
        </Pressable>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    width: 1100,
    marginTop: 14,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  viewText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  description: {
    marginTop: 10,
    opacity: 0.85,
  },

  ctaBtn: {
    marginTop: 14,
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: theme.colors.deepForest,
  },

  ctaText: {
    color: "white",
    fontWeight: "600",
  },
});
