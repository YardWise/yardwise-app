import { StyleSheet, View, useWindowDimensions } from "react-native";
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
      <Text style={styles.providerLabel}>{label}</Text>
      <Text style={styles.connectedText}>Connected</Text>
    </View>
  );
}

export function AccountProviders({
  providers,
  onManage,
}: AccountProvidersProps) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const hasProviders = providers.length > 0;

  return (
    <View style={styles.section}>
      <View style={[styles.row, isMobile && styles.rowMobile]}>
        <View style={styles.left}>
          <Text variant="h3" style={styles.title}>
            Connected accounts
          </Text>

          {hasProviders ? (
            <View style={styles.providersList}>
              {providers.map((provider) => (
                <ProviderRow key={provider} label={formatProvider(provider)} />
              ))}
            </View>
          ) : (
            <Text style={styles.description}>No connected accounts yet.</Text>
          )}

          <Text style={styles.helperText}>
            You can sign in using any connected account.
          </Text>
        </View>

        {/* {onManage && (
          <View style={styles.action}>
            <Pressable onPress={onManage}>
              <Text style={styles.linkText}>Manage accounts</Text>
            </Pressable>
          </View>
        )} */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",

    paddingVertical: 10,
    paddingHorizontal: 28,

    borderLeftWidth: 2,
    borderLeftColor: "rgba(46,89,57,0.12)",

    marginBottom: 36,
  },

  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 32,
  },

  rowMobile: {
    flexDirection: "column",
    gap: 24,
  },

  left: {
    flex: 1,
    gap: 14,
  },

  title: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  providersList: {
    gap: 10,
    marginTop: 6,
  },

  providerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  providerLabel: {
    fontSize: 15,
    fontWeight: "500",
    color: theme.colors.deepForest,
  },

  connectedText: {
    opacity: 0.6,
    fontSize: 13,
  },

  description: {
    opacity: 0.7,
  },

  helperText: {
    opacity: 0.6,
    fontSize: 13,
  },

  action: {
    justifyContent: "flex-start",
  },

  linkText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
    fontSize: 14,
  },
});
