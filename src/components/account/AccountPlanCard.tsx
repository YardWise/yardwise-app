import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export interface AccountPlanCardProps {
  plan: "Free" | "Pro";
  onUpgrade: () => void;
}

export function AccountPlanCard({ plan, onUpgrade }: AccountPlanCardProps) {
  const isPro = plan === "Pro";

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text variant="h3">Plan</Text>

        <View
          style={[
            styles.planBadge,
            isPro ? styles.proBadge : styles.freeBadge,
          ]}
        >
          <Text
            variant="caption"
            style={isPro ? styles.proText : styles.freeText}
          >
            {plan}
          </Text>
        </View>
      </View>

      <Text variant="body" style={styles.description}>
        {isPro
          ? "You’re on YardWise Pro with enhanced soil insights."
          : "You’re on the Free plan with basic soil analysis."}
      </Text>

      {!isPro && (
        <Pressable onPress={onUpgrade} style={styles.upgradeBtn}>
          <Text variant="body" style={styles.upgradeText}>
            Upgrade to Pro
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

  planBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  freeBadge: {
    backgroundColor: "rgba(0,0,0,0.05)",
  },

  proBadge: {
    backgroundColor: theme.colors.deepForest,
  },

  freeText: {
    opacity: 0.8,
  },

  proText: {
    color: "white",
    fontWeight: "600",
  },

  description: {
    marginTop: 10,
    opacity: 0.85,
  },

  upgradeBtn: {
    marginTop: 14,
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: theme.colors.deepForest,
  },

  upgradeText: {
    color: "white",
    fontWeight: "600",
  },
});
