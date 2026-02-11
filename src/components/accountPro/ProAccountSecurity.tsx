import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { theme } from "../../theme";
import { ConfirmModal } from "../UI/ConfirmModal";
import { Text } from "../UI/Text";

export interface ProAccountSecurityProps {
  onLogout: () => void;
  onDeleteAccount: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function ProAccountSecurity({
  onLogout,
  onDeleteAccount,
  onPrivacy,
  onTerms,
}: ProAccountSecurityProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  function requestDeleteAccount() {
    setConfirmOpen(true);
  }

  function confirmDeleteAccount() {
    setConfirmOpen(false);
    onDeleteAccount();
  }

  return (
    <View style={styles.section}>
      <Text variant="h3" style={styles.title}>
        Security & legal
      </Text>

      {/* Actions */}
      <View style={styles.actions}>
        <Pressable onPress={onLogout}>
          <Text style={styles.linkText}>Log out</Text>
        </Pressable>

        <Pressable onPress={requestDeleteAccount}>
          <Text style={styles.destructiveText}>Delete account</Text>
        </Pressable>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Legal links */}
      <View style={styles.legalRow}>
        <Pressable onPress={onPrivacy}>
          <Text style={styles.legalText}>Privacy policy</Text>
        </Pressable>

        <Text style={styles.dot}>•</Text>

        <Pressable onPress={onTerms}>
          <Text style={styles.legalText}>Terms of service</Text>
        </Pressable>
      </View>

      <ConfirmModal
        visible={confirmOpen}
        title="Delete your account?"
        message="This will permanently delete your account, saved addresses, reports, and subscriptions. This action cannot be undone."
        confirmLabel="Delete account"
        destructive
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDeleteAccount}
      />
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
    gap: 18,
  },

  title: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  actions: {
    gap: 14,
  },

  linkText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
    fontSize: 14,
  },

  destructiveText: {
    color: theme.colors.error ?? "#B42318",
    fontWeight: "600",
    fontSize: 14,
  },

  divider: {
    height: 1,
    backgroundColor: "rgba(0,0,0,0.08)",
    marginVertical: 6,
  },

  legalRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  legalText: {
    fontSize: 13,
    opacity: 0.7,
  },

  dot: {
    opacity: 0.5,
  },
});
