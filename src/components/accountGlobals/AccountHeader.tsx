import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export type AccountProvider = "google" | "microsoft" | "magic";

export interface AccountHeaderProps {
  email: string | null;
  providers?: AccountProvider[];
  plan?: "Free" | "Pro";
  showProviders?: boolean;
}

function formatProvider(provider: AccountProvider) {
  switch (provider) {
    case "google":
      return "Google";
    case "microsoft":
      return "Microsoft";
    case "magic":
      return "Magic Link";
    default:
      return "Email";
  }
}

export function AccountHeader({
  email,
  providers = [],
  plan = "Free",
  showProviders = true,
}: AccountHeaderProps) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  return (
    <View style={styles.container}>
      <Text variant="h1" style={styles.pageTitle}>
        Your Account
      </Text>

      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text variant="caption" style={styles.label}>
              Signed in as
            </Text>

            <Text variant="body" style={styles.email}>
              {email ?? "—"}
            </Text>
          </View>

          {plan === "Pro" && (
            <View style={styles.proWrapper}>
              <View style={styles.proAccent} />
              <Text style={styles.proText}>Pro</Text>
            </View>
          )}
        </View>

        {showProviders && (
          <View style={styles.providersSection}>
            <Text variant="caption" style={styles.providersLabel}>
              Connected via
            </Text>

            <Text style={styles.providersText}>
              {providers.length > 0
                ? providers.map(formatProvider).join(" · ")
                : "Provider unknown"}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
    maxWidth: 1100,
    width: "100%",
  },

  pageTitle: {
    marginBottom: 30,
    fontSize: 30,
    fontWeight: "600",
  },

  card: {
    paddingVertical: 24,
    paddingHorizontal: 28,
    borderLeftWidth: 2,
    borderLeftColor: "rgba(46,89,57,0.15)",
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  label: {
    opacity: 0.6,
    marginBottom: 6,
  },

  email: {
    fontWeight: "600",
    fontSize: 18,
    color: theme.colors.deepForest,
  },

  proWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  proAccent: {
    width: 2,
    height: 20,
    backgroundColor: theme.colors.deepForest,
    opacity: 0.85,
  },

  proText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
    fontSize: 15,
  },

  providersSection: {
    marginTop: 22,
  },

  providersLabel: {
    opacity: 0.6,
    marginBottom: 6,
  },

  providersText: {
    color: theme.colors.deepForest,
    fontWeight: "500",
    fontSize: 14,
  },
});
