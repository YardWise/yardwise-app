import {
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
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
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const hasProviders = providers.length > 0;
  const canManage = Boolean(onManage);

  return (
    <View style={styles.card}>
      {/* Row that collapses on mobile */}
      <View style={[styles.row, isMobile && styles.rowMobile]}>
        {/* Left content */}
        <View style={styles.left}>
          <View style={styles.headerRow}>
            <Text variant="h3">Connected accounts</Text>
          </View>

          {hasProviders ? (
            <View
              style={[
                styles.providersList,
                isMobile && styles.providersListMobile,
              ]}
            >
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
        </View>

        {/* Action */}
        {canManage && (
          <View style={styles.action}>
            <Pressable
              onPress={onManage}
              style={[
                styles.button,
                isMobile && styles.buttonMobile,
              ]}
            >
              <Text variant="button">Manage accounts</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    maxWidth: 1100,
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
    alignItems: "stretch",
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

  /* --- Providers --- */
  providersList: {
    marginTop: 10,
    gap: 8,
    maxWidth: "50%", // ✅ desktop constraint
  },

  providersListMobile: {
    maxWidth: "100%", // ✅ mobile override
  },

  providerRow: {
    width: "100%",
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

  /* --- Action alignment --- */
  action: {
    justifyContent: "center", // vertically center button on desktop
  },

  button: {
    alignSelf: "flex-start",
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },

  buttonMobile: {
    alignSelf: "stretch",
    alignItems: "center",
    marginTop: 12,
  },
});
