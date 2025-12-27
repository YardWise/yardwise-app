import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export type AccountProvider = "google" | "microsoft" | "magic";

export interface AccountHeaderProps {
  email: string | null;
  providers?: AccountProvider[];
}

function ProviderPill({ label }: { label: string }) {
  return (
    <View style={styles.pill}>
      <Text variant="caption" style={styles.pillText}>
        {label}
      </Text>
    </View>
  );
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
      return "Unknown";
  }
}

export function AccountHeader({ email, providers = [] }: AccountHeaderProps) {
  return (
    <View style={styles.container}>
      <Text variant="h1">Account</Text>

      <View style={styles.card}>
        <Text variant="caption" style={styles.label}>
          Signed in as
        </Text>

        <Text variant="body" style={styles.email}>
          {email ?? "—"}
        </Text>

        <View style={styles.providersRow}>
          {providers.length > 0 ? (
            providers.map((provider) => (
              <ProviderPill
                key={provider}
                label={formatProvider(provider)}
              />
            ))
          ) : (
            <ProviderPill label="Provider unknown" />
          )}
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: 1100,
  },

  card: {
    marginTop: 12,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },

  label: {
    opacity: 0.7,
  },

  email: {
    marginTop: 6,
    fontWeight: "600",
    color: theme.colors.deepForest,
  },

  providersRow: {
    marginTop: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  pill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.05)",
  },

  pillText: {
    opacity: 0.8,
  },
});
