import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export interface AccountSecurityProps {
  onLogout: () => void;
  onDeleteAccount: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

function RowButton({
  label,
  onPress,
  destructive,
}: {
  label: string;
  onPress: () => void;
  destructive?: boolean;
}) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Text
        variant="body"
        style={[styles.rowText, destructive && styles.destructiveText]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function AccountSecurity({
  onLogout,
  onDeleteAccount,
  onPrivacy,
  onTerms,
}: AccountSecurityProps) {
  return (
    <View style={styles.card}>
      <Text variant="h3" style={styles.title}>
        Security & legal
      </Text>

      <View style={styles.section}>
        <RowButton label="Privacy Policy" onPress={onPrivacy} />
        <RowButton label="Terms of Service" onPress={onTerms} />
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <RowButton label="Log out" onPress={onLogout} />
        <RowButton
          label="Delete account"
          onPress={onDeleteAccount}
          destructive
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    marginTop: 14,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },

  title: {
    marginBottom: 10,
  },

  section: {
    gap: 4,
  },

  row: {
    paddingVertical: 12,
  },

  rowText: {
    fontWeight: "500",
  },

  destructiveText: {
    color: "#B42318",
    fontWeight: "600",
  },

  divider: {
    marginVertical: 12,
    height: 1,
    backgroundColor: theme.colors.moss,
    opacity: 0.18,
  },
});
