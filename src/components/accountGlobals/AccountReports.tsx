import {
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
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
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const hasReports = count > 0;
  const canView = Boolean(onView);

  return (
    <View style={styles.card}>
      {/* Row that collapses on mobile */}
      <View style={[styles.row, isMobile && styles.rowMobile]}>
        {/* Left content */}
        <View style={styles.left}>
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
        </View>

        {/* Action */}
        {canView && (
          <View style={styles.action}>
            <Pressable
              onPress={onView}
              style={[
                styles.button,
                isMobile && styles.buttonMobile,
              ]}
            >
              <Text variant="button">
                {hasReports ? "View reports" : "Generate report"}
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",          // ✅ mobile-safe
    maxWidth: 1100,         // ✅ matches other cards
    marginTop: 14,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },

  /* --- Row logic --- */
  row: {
    flexDirection: "row",
    alignItems: "stretch", // important for vertical centering
    gap: 16,
  },

  rowMobile: {
    flexDirection: "column",
    alignItems: "flex-start",
  },

  left: {
    flex: 1,
    gap: 10,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  description: {
    opacity: 0.85,
  },

  /* --- Action alignment --- */
  action: {
    justifyContent: "center", // ✅ vertical centering on desktop
  },

  button: {
    alignSelf: "flex-start",
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },

  buttonMobile: {
    alignSelf: "stretch",     // ✅ full-width button on mobile
    alignItems: "center",
    marginTop: 12,
  },
});
