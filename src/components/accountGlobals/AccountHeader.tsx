import { StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";
import { Text } from "../UI/Text";

export type AccountProvider = "google" | "microsoft" | "magic";

export interface AccountHeaderProps {
  email: string | null;
  providers?: AccountProvider[];
  plan?: "Free" | "Pro";
  showProviders?: boolean;
}

export function AccountHeader({
  email,
  plan = "Free",
}: AccountHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <Text style={styles.pageTitle}>Account</Text>
        {plan === "Pro" && (
          <View style={styles.proBadge}>
            <Text style={styles.proBadgeText}>PRO</Text>
          </View>
        )}
      </View>

      <View style={styles.profileCard}>
        <Text style={styles.emailLabel}>Signed in as</Text>
        <Text style={styles.email}>{email ?? "—"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 4,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
  },

  pageTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: colors.textPrimary,
  },

  proBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: colors.deepForest,
  },

  proBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 1,
  },

  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 4,
  },

  emailLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: "500",
  },

  email: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.deepForest,
  },
});
