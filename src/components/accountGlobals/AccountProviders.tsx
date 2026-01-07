import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";
import type { AccountProvider } from "./AccountHeader";

export interface AccountProvidersProps {
  providers: AccountProvider[];
  onManage?: () => void;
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

function ProviderRow({ label }: { label: string }) {
  return (
    <View style={styles.providerRow}>
      <Text variant="body">{label}</Text>
      <Text variant="caption" style={styles.connectedText}>
        Connected
      </Text>
    </View>
  );
}

export function AccountProviders({
  providers,
  onManage,
}: AccountProvidersProps) {
  const hasProviders = providers.length > 0;
  const canManage = Boolean(onManage);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text variant="h3">Connected accounts</Text>
      </View>

      {hasProviders ? (
        <View style={styles.providersList}>
          {providers.map((provider) => (
            <ProviderRow
              key={provider}
              label={formatProvider(provider)}
            />
          ))}
        </View>
      ) : (
        <Text variant="body" style={styles.description}>
          No connected accounts yet.
        </Text>
      )}

      <Text variant="caption" style={styles.helperText}>
        You can sign in using any connected account.
      </Text>

      {canManage && (
        <Pressable
          onPress={onManage}
          style={styles.button}
        >
          <Text variant="button">
            Manage accounts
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

  manageText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  providersList: {
    marginTop: 10,
    gap: 8,
  },

  providerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.04)",
  },

  connectedText: {
    opacity: 0.7,
  },

  description: {
    marginTop: 10,
    opacity: 0.85,
  },

  helperText: {
    marginTop: 10,
    opacity: 0.65,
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
