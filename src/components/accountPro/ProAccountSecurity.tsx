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
    <View style={styles.card}>
      <Text variant="h3" style={styles.title}>
        Security & legal
      </Text>

      {/* Actions */}
      <View style={styles.actions}>
        <Pressable onPress={onLogout} style={styles.actionRow}>
          <Text>Log out</Text>
        </Pressable>

        <Pressable
          onPress={requestDeleteAccount}
          style={styles.actionRow}
        >
          <Text style={styles.destructiveText}>
            Delete account
          </Text>
        </Pressable>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Legal links */}
      <View style={styles.legalRow}>
        <Pressable onPress={onPrivacy}>
          <Text muted style={styles.legalText}>
            Privacy policy
          </Text>
        </Pressable>

        <Text muted>•</Text>

        <Pressable onPress={onTerms}>
          <Text muted style={styles.legalText}>
            Terms of service
          </Text>
        </Pressable>
      </View>

      {/* 🔴 CONFIRM DELETE MODAL */}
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
  card: {
    maxWidth: 1100,
    width: "100%",
    backgroundColor: theme.colors.subtleOnDark,
    borderRadius: 16,
    padding: 24,
    gap: 16,

    shadowColor: theme.colors.neutralGrey,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  title: {
    marginBottom: 4,
  },

  actions: {
    gap: 12,
  },

  actionRow: {
    paddingVertical: 8,
  },

  destructiveText: {
    color: theme.colors.error ?? "#B42318",
    fontWeight: "600",
  },

  divider: {
    height: 1,
    backgroundColor: theme.colors.neutralGrey,
    opacity: 0.2,
    marginVertical: 4,
  },

  legalRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  legalText: {
    fontSize: 13,
  },
});
