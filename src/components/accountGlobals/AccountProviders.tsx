import { StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";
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

export function AccountProviders({ providers }: AccountProvidersProps) {
  if (providers.length === 0) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Sign-in methods</Text>
      <View style={styles.list}>
        {providers.map((provider) => (
          <View key={provider} style={styles.row}>
            <Text style={styles.providerName}>{formatProvider(provider)}</Text>
            <View style={styles.connectedPill}>
              <Text style={styles.connectedText}>Connected</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 14,
  },

  title: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  list: {
    gap: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  providerName: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.textPrimary,
  },

  connectedPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: colors.deepForest + "12",
  },

  connectedText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.deepForest,
  },
});
