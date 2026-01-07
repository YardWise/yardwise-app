import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export interface AccountReportsProps {
  count: number;
  onView?: () => void;
  plan?: "Free" | "Pro";
}

export function AccountReports({
  count,
  onView,
  plan = "Free",
}: AccountReportsProps) {
  const hasReports = count > 0;
  const canView = Boolean(onView);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text variant="h3">Reports</Text>
      </View>

      <Text variant="body" style={styles.description}>
        {hasReports
          ? `You have ${count} report${count > 1 ? "s" : ""} available.`
          : plan === "Pro"
          ? "Generate a report to unlock full soil insights."
          : "Generate a soil report to track your lawn’s condition over time."}
      </Text>

      {canView && (
        <Pressable
          onPress={onView}
          style={styles.button}
        >
          <Text variant="button">
            {hasReports ? "View reports" : "Generate report"}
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

  button: {
    marginTop: 16,
    alignSelf: "flex-start",
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
});
